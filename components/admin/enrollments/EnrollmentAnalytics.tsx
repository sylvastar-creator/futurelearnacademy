"use client";

export default function EnrollmentAnalytics() {

  return (

    <div className="bg-white rounded-xl shadow-lg p-8">

      <h2 className="text-2xl font-bold mb-8">

        Enrollment Analytics

      </h2>

      <div className="grid grid-cols-4 gap-6">

        <AnalyticsCard
          title="Conversion"
          value="86%"
        />

        <AnalyticsCard
          title="Completion"
          value="79%"
        />

        <AnalyticsCard
          title="Renewals"
          value="42%"
        />

        <AnalyticsCard
          title="Retention"
          value="91%"
        />

      </div>

    </div>

  );

}

function AnalyticsCard({
  title,
  value,
}:{
  title:string;
  value:string;
}){

return(

<div className="border rounded-xl p-6 text-center">

<div className="text-gray-500">

{title}

</div>

<div className="text-4xl font-bold mt-4 text-cyan-700">

{value}

</div>

</div>

);

}