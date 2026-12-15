export interface Trip { id:string; name:string; emoji?:string; startDate:string; endDate:string; passengers:string[] }
export interface Category { id:string; tripId:string; name:string; builtinKey?:string }
export interface TravelDocument { id:string; tripId:string; categoryId:string; title:string; date?:string; notes?:string; fileName:string; mimeType:string; sizeBytes:number; blob:Blob }
export const defaults=[['flights','Voli','✈'],['accommodation','Alloggi','⌂'],['transport','Trasporti','🚆'],['attractions','Attrazioni','🎟'],['personal','Documenti personali','▣'],['health','Salute e assicurazioni','✚'],['other','Altri documenti','▰']] as const;
export function today(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
