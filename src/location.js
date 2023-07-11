
const Location = () => { 
    const [address, setAddress] = useState("fetching ...");
    useEffect(() => {
        (async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
            setErrorMsg("Permission to access location was denied");
            return;
        }

        let location = await Location.getCurrentPositionAsync({});
        setLocation(location);
        console.log(JSON.stringify(location))
        fetchLocation(location)
        })();
    }, []);

    let text = "Waiting..";
    if (errorMsg) {
        text = errorMsg;
    } else if (location) {
        text = JSON.stringify(location);
    }

    async function fetchLocation(location) {
        const { coords } = location

        const response = await fetch("https://maps.googleapis.com/maps/api/geocode/json?latlng=${coords.latitude},${coords.longitude}&key=AIzaSyAs7fOivQeVLBR5tYjM_3VIMq9p9k0nqSo");
        const jsonData = await response.json();
        //alert(JSON.stringify(jsonData))
        console.log(JSON.stringify(jsonData.results[0]['formatted_address']))
        setAddress(JSON.stringify(jsonData.results[0]['formatted_address']));
        jsonData.results[0].address_components.forEach(element => {
        console.log(element)
        if (element.types.includes("postal_code")) {



            setAddress(element.long_name)



        }

        });
    }
}

export default Location;