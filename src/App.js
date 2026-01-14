import React,{useState} from "react";
import Header from "./components/Header/Header";
import Body from "./components/Body/Body";

const AppLayout = () => {

    const [searchText , setSearchText] = useState("")
    return (
        <>
            <Header 
            searchText = {searchText}
            setSearchText = {setSearchText}/>

            <Body
            searchText = {searchText}/>
        </>
    );
};

export default AppLayout;
