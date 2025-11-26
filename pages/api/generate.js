import { Configuration, OpenAIApi } from "openai";

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

export default async function (req, res) {
  if (!configuration.apiKey) {
    res.status(500).json({
      error: {
        message:
          "OpenAI API key not configured",
      },
    });
    return;
  }

  const startDate = req.body.startDate || "";
  const endDate = req.body.endDate || "";
  const place = req.body.place || "";
  const destination = req.body.destination || "";

  console.log(destination);

  if (startDate.trim().length === 0) {
    res.status(400).json({
      error: {
        message: "Please enter a valid day",
      },
    });
    return;
  }

  try {
    const completion = await openai.createCompletion({
      model: "text-davinci-003",
      prompt: generatePrompt(startDate, endDate, place, destination),
      temperature: 0.6,
      max_tokens: 1000,
    });
    console.log(completion);
    const fullText = formatChoices(completion.data.choices);
    res.status(200).json({ result: fullText });
  } catch (error) {
    // Consider adjusting the error handling logic for your use case
    if (error.response) {
      console.error(error.response.status, error.response.data);
      res.status(error.response.status).json(error.response.data);
    } else {
      console.error(`Error with OpenAI API request: ${error.message}`);
      res.status(500).json({
        error: {
          message: "An error occurred during your request.",
        },
      });
    }
  }
}

function generatePrompt(startDate, endDate, place, destination) {
  return `Please suggest itinerary for trip to ${place} from ${startDate} to ${endDate}.
  The itinerary should include places to visit, activities to do, and restaurants to try.
  ${destination} must be included.
  Answer must be separated by hours.
  And give address each place for calling kakaomap api 
  
  anwser format
  {
    day 1
      time : place (Latitude,Longtitude)
      time : place (Latitude,Longtitude)
      time : place (Latitude,Longtitude)
      time : place (Latitude,Longtitude)
    day 2
      time : place (Latitude,Longtitude)
      time : place (Latitude,Longtitude)
      time : place (Latitude,Longtitude)
      time : place (Latitude,Longtitude)
    day 3
      time : place (Latitude,Longtitude)
      time : place (Latitude,Longtitude)
      time : place (Latitude,Longtitude)
      time : place (Latitude,Longtitude)
  }`;
}


function formatChoices(choices) {
  let fullText = "";
  for (const choice of choices) {
    fullText += choice.text;
  }
  return fullText;
}
