import { Alert, StyleSheet } from "react-native";

import Loader from "@/components/loader";
import Weather, { IweatherOptions } from "@/components/weather";
import axios from "axios"
import * as Location from "expo-location";
import { useEffect, useState } from "react";

interface Locations {
  name: string,
  main: {
    temp: number
  },
  weather: {
    main: keyof IweatherOptions  
  }[]
}

const API_KEY = "cd894f226099e03bd00257ed781081da"

export default function HomeScreen() {
  const [isLoader, setIsLoader] = useState(true);
  const [location, setLocation] = useState<Locations | undefined>();

  const getLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission to access location was denied");
        return;
      }
      const {coords} = await Location.getCurrentPositionAsync({})
      
      const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${coords.latitude}&lon=${coords.longitude}&appid=${API_KEY}&units=metric`)
      setLocation(res.data)
      
      setIsLoader(false)
    } catch (er) {
      console.log(er)
      Alert.alert("I cannot find current location");
    }
  };

  const setWeather = async (query: string) => {
    const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric`)
      setLocation(res.data)
      setIsLoader(false)
  }
  useEffect(() => {
    getLocation();
  }, []);
  return isLoader ? <Loader /> : <Weather temp={location?.main.temp || 0} name={location?.name || ""} condition={location?.weather[0].main || "Clear"} setWeather={setWeather}/>;
}
