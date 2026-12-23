import type { RecordItem } from '@/shared/types/record.types';
export const categories=['Phòng khách','Phòng ngủ','Phòng ăn','Trang trí'];
export const categorySeed: RecordItem[]=categories.map((n,i)=>({id:'DM-0'+(i+1),name:n,detail:'Danh mục nội thất',status:'Hoạt động'}))
