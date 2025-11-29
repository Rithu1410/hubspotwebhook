export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Only POST allowed" });
  }

  const HUBSPOT_KEY = process.env.HUBSPOT_KEY;

  const { name, email, phone, tripType, budget, message } = req.body;

  try {
    const response = await fetch(
      "https://api.hubapi.com/crm/v3/objects/contacts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${HUBSPOT_KEY}`
        },
        body: JSON.stringify({
          properties: {
            firstname: name,
            email: email,
            phone: phone,
            trip_type: tripType,
            budget: budget,
            user_message: message,
            lifecyclestage: "lead"
          }
        })
      }
    );

    const data = await response.json();
    return res.status(200).json({ success: true, hubspot_response: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}
