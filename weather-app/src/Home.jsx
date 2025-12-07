import React, { useState, useEffect } from "react";
import axios from "axios";
import './Home.css';
import searchImg from './images/search.png';
import humidityImg from './images/humidity.png';
import windImg from './images/wind.png';
import MinImg from './images/temperature-low.png';
import MaxImg from './images/temperature-high.png';

const GetWeather = () => {
  const [temp, setTemp] = useState(0.0);
  const [name, setName] = useState("");
  const [humidity, setHumidity] = useState(0.0);
  const [speed, setSpeed] = useState(0.0);
  const [temp_min, setTempMin] = useState(0.0);
  const [temp_max, setTempMax] = useState(0.0);
  const [cityName, setCityName] = useState("");
  const [error, setError] = useState(null);
  const [icon , seticon] = useState("02d");
  const [des , setDes] = useState("");

  // Handle input change
  const handleInputChange = (e) => {
    setCityName(e.target.value);
  };

  // Handle search click

  const handleSearch = () => {
    if (cityName.trim() != "") {
      fetchWeatherData(cityName.trim());
    } else {
      console.log("Please enter a city name.");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };  

  // Function to fetch weather data
  const fetchWeatherData = (city) => {
    axios
      .get("https://api.openweathermap.org/data/2.5/weather?q="+city+"&units=metric&appid=e3145350b01d9ab4424ba03dd169ee28")
      .then((response) => {
        setTemp(response.data.main.temp);
        setName(response.data.name);
        setHumidity(response.data.main.humidity);
        setSpeed(response.data.wind.speed);
        setTempMin(response.data.main.temp_min);
        setTempMax(response.data.main.temp_max);
        seticon(response.data.weather[0].icon);
        setDes(response.data.weather[0].main);
        setError(null);
      })
      .catch(() => {
        setError("Could not fetch weather data. Please try again.");
      });
  };

  // Fetch initial data for a default city
  useEffect(() => {
    fetchWeatherData("New York"); // Default city for initial data load
  }, []);

  return (
    <div className="display">
      <div className="card">
        <div className="search">
          <input type="text" placeholder="Enter City Name" onChange={handleInputChange} onKeyDown={handleKeyPress}/>
          <button onClick={handleSearch}>
            <img src={searchImg} alt="searchImg" />
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        <div className="imageContainer">
            <img src={"https://openweathermap.org/img/wn/"+icon+".png"} alt="clearImg" className="clear" />
        </div>
        <div className="des">{des}</div>
        <div className="temp">{Math.floor(temp)} °C</div>
        <div className="name">{name}</div>
        <div className="details">
          <div className="row">
            <div className="col">
              <img src={humidityImg} alt="humidityImg" />
              <div>
                <p className="humidity">{humidity}%</p>
                <p className="detailsText">Humidity</p>
              </div>
            </div>

            <div className="col">
              <img src={windImg} alt="windImg" />
              <div>
                <p className="wind">{Math.floor(speed)} m/s</p>
                <p className="detailsText">Wind Speed</p>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col">
              <img src={MinImg} alt="MinTempImg" />
              <div>
                <p className="min_temp">{Math.floor(temp_min)} °C</p>
                <p className="detailsText">Min Temp</p>
              </div>
            </div>

            <div className="col">
              <img src={MaxImg} alt="MaxTempImg" />
              <div>
                <p className="max_temp">{Math.floor(temp_max)} °C</p>
                <p className="detailsText">Max Temp</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetWeather;