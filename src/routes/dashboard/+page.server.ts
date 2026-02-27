//bao ve route dashboard, chi cho phep truy cap khi da dang nhap
 import { redirect } from '@sveltejs/kit';
 import type { PageServerLoad } from './$types';

 export const load: PageServerLoad = async ({locals}) =>{
   //kiem tra xem user da duoc gan vao locals chua, 
   // neu chua thi redirect ve trang login
    if(!locals.user){
        throw redirect(302,'/login')
    }
    //neu da duoc gan vao locals thi 
    // tra ve du lieu nguoi dung de hien thi tren dashboard
 return {user: locals.user}
}