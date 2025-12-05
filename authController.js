export const registerUser = async (req, res) => {
  res.json({ success: true, message: "User registered (placeholder)" });
};

export const loginUser = async (req, res) => {
  res.json({ success: true, token: "temporary-jwt-placeholder" });
};