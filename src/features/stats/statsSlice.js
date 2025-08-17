import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cards: [
    { id: "revenue", title: "Revenue", value: "$12,340", change: "+12%", trend: "up" },
    { id: "users", title: "Users", value: "1,240", change: "-5%", trend: "down" },
    { id: "orders", title: "Orders", value: "320", change: "+8%", trend: "up" },
    { id: "refunds", title: "Refunds", value: "23", change: "-2%", trend: "down" }
  ],
  weeklySeries: [
    { name: "Mon", value: 400 },
    { name: "Tue", value: 300 },
    { name: "Wed", value: 500 },
    { name: "Thu", value: 200 },
    { name: "Fri", value: 600 },
    { name: "Sat", value: 450 },
    { name: "Sun", value: 700 }
  ]
};

const statsSlice = createSlice({
  name: "stats",
  initialState,
  reducers: {
    // add reducers if you need to update data at runtime
  },
});

export default statsSlice.reducer;
