let weather = "sunny";

switch(weather){
    case "Rainnig":
      console.log("Don't forget to keep your umbrella with you");
      break;
    case "sunny":
        console.log ("Wear light");
        break;
    case "cloudy":
        console.log ("get out");
        break;
    case "stormy":
        console.log ("Don't go out for a while");
        break;
    default:
        console.log("Unknown weather condition:" , weather);
}
