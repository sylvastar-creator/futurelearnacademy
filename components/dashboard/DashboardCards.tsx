export default function DashboardCards() {

const cards = [

["📚","Courses","10"],

["🏆","Certificates","2"],

["💼","Internship","Active"],

["📈","Progress","65%"]

];

return(

<div className="grid md:grid-cols-4 gap-6 mt-8">

{cards.map((item,index)=>(

<div
key={index}
className="bg-white rounded-xl shadow-lg p-8">

<h2 className="text-4xl">{item[0]}</h2>

<p className="mt-4 text-gray-500">{item[1]}</p>

<h3 className="text-3xl font-bold mt-2">

{item[2]}

</h3>

</div>

))}

</div>

)

}