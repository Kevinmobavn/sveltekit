//doc user
import type { Handle } from '@sveltejs/kit';
 
export const handle: Handle = async ({event, resolve}) =>{
    const token = event.cookies.get('token')

    //kiem tra token, neu khong co thi redirect ve trang login
   if(token){
    const res = await fetch('http://localhost:3000/auth/profile',{
        headers:{Authorization: `Bearer ${token}`}
    })
    if(res.ok){
        event.locals.user = await res.json() //gan du lieu nguoi dung vao locals de su dung sau nay        
    } else {
        event.locals.user = null
    }
   }
   return resolve(event)
}