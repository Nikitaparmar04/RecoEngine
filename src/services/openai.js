// openai.js
// Service layer for communicating with the OpenAI API via Axios.
// All API calls related to AI recommendations are centralized here.

import axios from "axios";

// TODO: Add your OpenAI API key to a .env file as VITE_OPENAI_API_KEY
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

// Base axios instance pre-configured for OpenAI
const openaiClient = axios.create({
  baseURL: "https://api.openai.com/v1",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${OPENAI_API_KEY}`,
  },
});

export default openaiClient;
