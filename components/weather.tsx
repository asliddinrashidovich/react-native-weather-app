import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Button, ColorValue, StyleSheet, Text, TextInput } from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";
import { useState } from "react";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

interface ICondition {
  iconName: IconName;
  gradient: string[];
  title: string;
  description: string;
}

export interface IweatherOptions {
  Clear: ICondition;
  Thunderstorm: ICondition;
  Drizzle: ICondition;
  Rain: ICondition;
  Snow: ICondition;
  Clouds: ICondition;
  Dust: ICondition;
  Smoke: ICondition;
  Haze: ICondition;
  Mist: ICondition;
}

const weatherOptions: IweatherOptions = {
  Clear: {
    iconName: "weather-sunny",
    gradient: ["#FFCF71", "#2376DD"],
    title: "Amathing weather",
    description: "go for a walk",
  },
  Thunderstorm: {
    iconName: "weather-lightning",
    gradient: ["#141E30", "#243B55"],
    title: "Sit at home",
    description: "Do you see what is on the street",
  },
  Drizzle: {
    iconName: "weather-rainy",
    gradient: ["#3a7bd5", "#3a6073"],
    title: "Take an umbrella",
    description: "Perhaps the rain will increase soon",
  },
  Rain: {
    iconName: "weather-pouring",
    gradient: ["#000046", "#1CB5E0"],
    title: "It is raining outside",
    description: "So there will be rainbow soon!",
  },
  Snow: {
    iconName: "snowflake",
    gradient: ["#83a4d4", "#b6fbff"],
    title: "There is a snowball outside",
    description: "Dress warmly, make snowman",
  },
  Dust: {
    iconName: "weather-windy-variant",
    gradient: ["#B79891", "#94716B"],
    title: "Dusty",
    description: "Better close the windows",
  },
  Smoke: {
    iconName: "weather-windy",
    gradient: ["#56CCF2", "#2F80ED"],
    title: "On the street smog :(",
    description: "I do not advise going out unnecessarily",
  },
  Haze: {
    iconName: "weather-hazy",
    gradient: ["#3E5151", "#DECBA4"],
    title: "There's a snow outside!",
    description: "Dress warmly, make snowmen",
  },
  Mist: {
    iconName: "weather-fog",
    gradient: ["#606c88", "#3f4c6b"],
    title: "You cannot see a damn thing in the fog",
    description: "Do you see what is on the street",
  },
  Clouds: {
    iconName: "weather-cloudy",
    gradient: ["#757F9A", "#D7DDE8"],
    title: "The clouds",
    description: "Go for a walk, stop staing at home",
  },
};
function Weather({
  temp,
  name,
  condition,
  setWeather,
}: {
  temp: number;
  name: string;
  condition: keyof IweatherOptions;
  setWeather: any
}) {

  const [query, setQuery] = useState('')
  return (
    <LinearGradient
      colors={weatherOptions[condition].gradient as [ColorValue, ColorValue]}
      style={styles.mainContainer}
    >
      <ThemedView style={styles.container}>
        <MaterialCommunityIcons
          size={90}
          color={"white"}
          name={weatherOptions[condition].iconName}
        />
        <ThemedView style={styles.flex}>
          <ThemedText style={styles.temp}>{temp} </ThemedText>
          <ThemedText style={styles.name}>| {name}</ThemedText>
        </ThemedView>
      </ThemedView>
      <ThemedView style={styles.textContainer}>
        <ThemedText style={styles.title}>
          {weatherOptions[condition].title}
        </ThemedText>
        <ThemedText style={styles.description}>
          {weatherOptions[condition].description}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.searchContainer}>
        <TextInput value={query} onChangeText={text => setQuery(text)} placeholder="City" style={styles.input} />
        <Button onPress={() => setWeather(query)} title="search"/>
      </ThemedView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  container: {
    flex: 3,
    backgroundColor: "transparent",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  textContainer: {
    flex: 2,
    backgroundColor: "transparent",
    justifyContent: "center",
    paddingHorizontal: 40,
    alignItems: "flex-start",
  },
  searchContainer: {
    flex: 3,
    width: "100%",
    flexDirection: "row",
    backgroundColor: "transparent",
    justifyContent: "flex-start",
    paddingHorizontal: 40,
    alignItems: "flex-start",
  },
  temp: {
    fontSize: 28,
    color: "white",
  },
  name: {
    fontSize: 28,
    color: "white",
  },
  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "300",
    marginBottom: 10,
    textAlign: "left",
  },
  description: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "left",
  },
  input: {
    borderBlockColor: "transparent",
    borderWidth: 1,
    padding: 8,
    marginBottom: 10,
    width: "70%",
    borderColor: "#e8e8e8",
  },
  buttonSearch: {
    borderBlockColor: "#555",
    width: "100%",
  },
  buttonSearchText: {
    borderBlockColor: "transparent",
    padding: 10,
    width: "100%",
    textAlign: "center"
  },
  flex: {
    backgroundColor: "transparent",
    flexDirection: "row",
    alignItems: "center",
  },
});

export default Weather;
