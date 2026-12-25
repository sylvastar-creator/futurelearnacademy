import { db } from "@/lib/firebase";

import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";

export interface Payment {

  id?: string;

  enrollmentId: string;

  studentId: string;

  courseId: string;

  amount: number;

  discount: number;

  tax: number;

  totalAmount: number;

  paymentMethod:
    | "Cash"
    | "Card"
    | "UPI"
    | "Net Banking"
    | "Razorpay"
    | "Stripe";

  transactionId?: string;

  invoiceNo?: string;

  status:
    | "Pending"
    | "Paid"
    | "Failed"
    | "Refunded";

  paidAt?: any;

  remarks?: string;

  createdAt?: any;

  updatedAt?: any;

}

const COLLECTION="payments";

/* ==============================
Create Payment
============================== */

export async function createPayment(
  payment:Payment
){

const ref=doc(collection(db,COLLECTION));

await setDoc(ref,{

...payment,

createdAt:serverTimestamp(),

updatedAt:serverTimestamp(),

});

return ref.id;

}

/* ==============================
Get Payment
============================== */

export async function getPayment(
id:string
){

const snap=await getDoc(
doc(db,COLLECTION,id)
);

if(!snap.exists()) return null;

return{

id:snap.id,

...snap.data(),

};

}

/* ==============================
Student Payments
============================== */

export async function getStudentPayments(
studentId:string
){

const q=query(

collection(db,COLLECTION),

where("studentId","==",studentId),

orderBy("createdAt","desc")

);

const snap=await getDocs(q);

return snap.docs.map(doc=>({

id:doc.id,

...doc.data(),

}));

}

/* ==============================
Update Payment
============================== */

export async function updatePayment(

id:string,

data:Partial<Payment>

){

await updateDoc(

doc(db,COLLECTION,id),

{

...data,

updatedAt:serverTimestamp(),

}

);

}

/* ==============================
Delete Payment
============================== */

export async function deletePayment(
id:string
){

await deleteDoc(
doc(db,COLLECTION,id)
);

}