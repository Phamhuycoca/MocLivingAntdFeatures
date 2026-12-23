export const money = (value:number) => new Intl.NumberFormat('vi-VN', {style:'currency',currency:'VND',maximumFractionDigits:0}).format(value)
export const dateNow = () => new Date().toLocaleDateString('vi-VN')
export const makeId = (prefix:string) => prefix+'-'+Date.now().toString().slice(-7)
export const match = (value:unknown, query:string) => JSON.stringify(value).toLocaleLowerCase('vi-VN').includes(query.toLocaleLowerCase('vi-VN'))
export function downloadText(name:string, content:string, type='text/plain;charset=utf-8') {
 const url=URL.createObjectURL(new Blob([content],{type})); const a=document.createElement('a'); a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000)
}
export const statusColor=(s:string)=>/Hủy|Hết|Ngừng/.test(s)?'error':/Chờ|chuẩn bị/.test(s)?'warning':/Đang|Đổi trả/.test(s)?'processing':/Hoàn thành|Thành công|Hoạt động|Còn hàng|Đã duyệt|Đã gửi/.test(s)?'success':'default'
