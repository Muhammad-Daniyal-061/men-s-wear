import axios from "axios";

async function fetchHomeData() {
  try {
    const response = await axios.get(
      "http://localhost:4000/api/v1/categories/getallcategory"
    );

    return response.data; 
  } catch (error) {
    throw new Error(error?.response?.data?.message || "Failed to fetch data");
  }
}

export{fetchHomeData}



