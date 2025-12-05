export const processMessage = async (req, res) => {
  const { message } = req.body;
  res.json({ reply: `Echo: ${message}` });
};