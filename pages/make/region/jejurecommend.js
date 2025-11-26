import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function jejurecommend() {
  //for input schedule
  const router = useRouter();
  const { dateRange } = router.query;
  const { destinations } = router.query;

  //date
  const ranges = dateRange && JSON.parse(dateRange);

  //destination
  const parsedDestinations = destinations && JSON.parse(destinations);
  const destinationNames = parsedDestinations?.map((destination) => destination.value).join(", ");

  const startDate = ranges && ranges[0].startDate.substring(0, 10);
  const endDate = ranges && ranges[0].endDate.substring(0, 10);
  console.log("Selected Range:", startDate, endDate);
  console.log("destination:", parsedDestinations);
  console.log("destinationNames", destinationNames);

  const [result, setResult] = useState();

  useEffect(() => {
    console.log("hi");
    async function generatetravel() {
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ 
            startDate: startDate,
            endDate: endDate,
            place: "jeju",
            destination: destinationNames,
          }),
        });

        const data = await response.json();
        
        if (response.status !== 200) {
          throw (
            data.error ||
            new Error(`Request failed with status ${response.status}`)
          );
        }

        setResult(data.result);

        console.log(data);
      } catch (error) {
        // Consider implementing your own error handling logic here
        console.error(error);
        alert(error.message);
      }
    }

    generatetravel();
  }, [startDate, endDate]);

  return (
    <div>
      <p>{startDate}</p>
      <p>{endDate}</p>
        <h3>travel schedule</h3>
        <pre>{result}</pre>
    </div>
  );
}
