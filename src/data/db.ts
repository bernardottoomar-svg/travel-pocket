import {defaults} from './types';
import type {Trip,Category,TravelDocument} from './types';
let opening:Promise<IDBDatabase>|undefined;
function db(){return opening ??= new Promise<IDBDatabase>((resolve,reject)=>{
 const req=indexedDB.open('travel-pocket',1);
 req.onupgradeneeded=()=>{const d=req.result; d.createObjectStore('trips',{keyPath:'id'});d.createObjectStore('categories',{keyPath:'id'}).createIndex('tripId','tripId');const docs=d.createObjectStore('documents',{keyPath:'id'});docs.createIndex('tripId','tripId');docs.createIndex('categoryId','categoryId');};
 req.onsuccess=()=>{req.result.onversionchange=()=>{req.result.close();opening=undefined};resolve(req.result)};
 req.onerror=()=>{opening=undefined;reject(req.error)};
 req.onblocked=()=>{opening=undefined;reject(new Error('Chiudi le altre finestre di Travel Pocket.'))};
});}
function result<T>(r:IDBRequest<T>):Promise<T>{return new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
function complete(t:IDBTransaction):Promise<void>{return new Promise((ok,no)=>{t.oncomplete=()=>ok();t.onabort=()=>no(t.error??new Error('Operazione annullata'));t.onerror=()=>no(t.error)})}
export async function snapshot(){const d=await db();const t=d.transaction(['trips','categories','documents']);const [trips,categories,documents]=await Promise.all([result<Trip[]>(t.objectStore('trips').getAll()),result<Category[]>(t.objectStore('categories').getAll()),result<TravelDocument[]>(t.objectStore('documents').getAll())]);return {trips,categories,documents};}
export async function saveTrip(trip:Trip,isNew:boolean){const d=await db();const t=d.transaction(['trips','categories'],'readwrite');const done=complete(t);if(isNew){t.objectStore('trips').add(trip);for(const [builtinKey,name] of defaults)t.objectStore('categories').add({id:crypto.randomUUID(),tripId:trip.id,name,builtinKey});}else t.objectStore('trips').put(trip);await done}
export async function addCategory(category:Category){const d=await db();const t=d.transaction('categories','readwrite');const done=complete(t);t.objectStore('categories').add(category);await done}
export async function deleteTrip(id:string){const d=await db();const t=d.transaction(['trips','categories','documents'],'readwrite');const done=complete(t);t.objectStore('trips').delete(id);for(const name of ['categories','documents']){const store=t.objectStore(name);const req=store.index('tripId').openKeyCursor(IDBKeyRange.only(id));req.onsuccess=()=>{const c=req.result;if(c){store.delete(c.primaryKey);c.continue()}}}await done}
