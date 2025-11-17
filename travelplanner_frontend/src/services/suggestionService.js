import axios from "axios";

const API = process.env.REACT_APP_API_URL;

const suggestionService = {
  getSuggestions: async (tripId, days = 0) => {
    const res = await axios.get(`${API}/api/trips/${tripId}/prefill-suggestions?days=${days}`);
    return res.data;
  }
};

export default suggestionService;
