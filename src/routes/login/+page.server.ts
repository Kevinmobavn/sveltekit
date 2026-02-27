
import { fail, redirect, type Actions } from '@sveltejs/kit';

// Handle the form submission
 export const actions: Actions ={
    default: async ({request,cookies}) =>{
        //lay thong tin tu form
const formData = await request.formData()
const email =  formData.get('email')
const password = formData.get('password')
  
//gui request den backend
const res = await fetch('http://localhost:3000/auth/login',{
method:'POST',
headers:{'Content-Type': 'application/json'},
body: JSON.stringify({email,password})

})
//kiem tra response, neu khong thanh cong thi tra ve loi, neu thanh cong thi lay du lieu tu response va xu ly tiep
 if (!res.ok){
    return fail (400,{message:'Invalid email or password'})
 }
 //neu thanh cong thi lay du lieu tu response va xu ly tiep
 const data = await res.json() //gan response data
    //🔥 luu token vao cookie
    cookies.set('token', data.access_token,{
        httpOnly:true,
        path:'/',
        secure: false, //🔥 set to true in production
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 //1 ngay
    })
    //🔥 sau khi luu token vao cookie thi redirect ve dasboard
    throw redirect(302,'/dashboard')
}
 }