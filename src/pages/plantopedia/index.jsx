import { useEffect, useState } from "react";

export default function Plantopedia() {
  const [plantList, setPlantList] = useState();
  const fetchPlantList = async () => {
    try {
      const response = await fetch(
        `https://perenual.com/api/v2/species-list?key=${process.env.REACT_APP_PERENUAL_API_KEY}`
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setPlantList(data.data);
    } catch (error) {
      console.log("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchPlantList();
  }, []);
  // fetchPlantList();

  return (
    <div className="w-full grid grid-cols-5 gap-2">
      {plantList?.map((plant) => {
        const {
          id,
          common_name,
          scientific_name,
          other_name,
          family,
          default_image,
        } = plant;

        const original_url = default_image?.original_url;

        return (
          <div key={id} className="border">
            <img
              src={original_url || "https://via.placeholder.com/150"}
              alt={common_name || "Unknown plant"}
            />
            <h3>{common_name || "Unnamed Plant"}</h3>
            <p>
              <em>{scientific_name || "Unknown species"}</em>
            </p>
            <p>Family: {family || "Unknown"}</p>
          </div>
        );
      })}
    </div>
  );
}
