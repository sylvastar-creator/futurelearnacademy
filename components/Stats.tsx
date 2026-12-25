export default function Stats(){

const data=[
["10,000+","Students"],
["100+","Courses"],
["50+","Projects"],
["20+","Internships"]
]

return(

<section className="py-20 bg-white">

<div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">

{data.map((item,index)=>(

<div key={index}
className="bg-slate-100 rounded-xl p-8 text-center shadow">

<h2 className="text-5xl font-bold text-cyan-500">
{item[0]}
</h2>

<p className="mt-3 text-lg">
{item[1]}
</p>

</div>

))}

</div>

</section>

)

}