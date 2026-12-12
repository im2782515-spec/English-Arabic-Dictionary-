const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());
app.use(express.static('.'));

const PI_API_KEY = "PUT_YOUR_PI_API_KEY_HERE";

// مكافأة App to User - عشان شرط الـ 5 معاملات
app.post('/reward', async (req, res) => {
  try{
    // هنا بتبعت 0.1 Pi للمستخدم
    // لازم تحط uid بتاع المستخدم الحقيقي من تسجيل الدخول
    const response = await axios.post('https://api.minepi.com/v2/payments', {
      payment: {
        amount: 0.1,
        memo: "Reward for learning",
        metadata: { type: "reward" },
        uid: req.body.uid
      }
    }, { headers: { Authorization: `Key ${PI_API_KEY}` } });
    res.json({ success: true, data: response.data });
  }catch(e){ res.json({ success: false, error: e.message }); }
});

app.listen(3000, () => console.log("Server running on 3000"));
