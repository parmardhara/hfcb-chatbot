import axios from "axios";

const BASE_URL = "https://dn8rr.api.infobip.com";
const API_KEY = "7a63d36f-afc9-4704-a3fd-e47e6fef0419";

export const infobipApi = axios.create({
    baseURL: BASE_URL,
    headers: {
        Authorization: `App ${API_KEY}`,
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});