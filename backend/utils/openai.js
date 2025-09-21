import "dotenv/config";

const getOpenAIAPIResponse = async(message) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{
                role: "user",
                content: message
            }]
        })
    };

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", options);
        const data = await response.json();

        if (data.error) {
      console.error("OpenAI Error:", data.error);
      return "⚠️ OpenAI quota exceeded. Please update your billing.";
    }

        return data.choices[0].message.content; //reply
    } catch(err) {
        console.error("Fetch Error:", err);
    return "Something went wrong with OpenAI API.";
    }
}

export default getOpenAIAPIResponse;