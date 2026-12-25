"use client";

export default function LoginHistoryTable({

history,

}: any) {

return (

<table className="w-full border">

<thead>

<tr>

<th>User</th>

<th>Login Time</th>

</tr>

</thead>

<tbody>

{history?.map((item: any) => (

<tr key={item.id}>

<td>{item.email}</td>

<td>{String(item.loginAt)}</td>

</tr>

))}

</tbody>

</table>

);

}