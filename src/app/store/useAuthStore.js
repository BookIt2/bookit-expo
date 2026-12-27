// import { create } from "zustand";

// const API =  ""

// export const useAuthStore = create((set, get) => ({


//     token: localStorage.getItem("token") || null,
//     user: null,
//     status: "idle" , // "idle" | "loading" | "error"
//     error: "",



//     //Signing Up New User 

//     SignUp: async (name, phone, email, password,role) => {
//         set({status: "loasding", error: ""})

//         try {
//             const res = await fetch (`${API}/auth/register`, {
//                 method: "POST",
//                 headers: {"Content-type": "application/json"},
//                 body: JSON.stringify({
//                     name,phone,email,password,role
//                 })
//             })

//             const data = await res.json();

//             if(!res.ok) {
//                 throw new Error(data.message || "SignUP Failed")
//             }

//             const token = data.accessToken || data.token

//             if(token) {
//                 localStorage.setItem("token", token)
//                 set({token, user: data, status: "idle", error: ""})
//             } else {
//                 set({status: "idle", error: ""})
//             }

//             return true





//         } catch(err) {
//             set({status: "error", error: err.message})
//         }
//     }


//     //Login User 

    
// }))