import axios from "axios"
import Modal from "../components/BaseModal";
import Alertas from "../components/BaseAlerta";
import tblas from "../components/BaseTabla";

export default function Index(){

    const conAxios=async ()=>{
        const options={
            url:"http://localhost:3000/prueba",
            method:"GET",
            headers:{
                "Content-Type":"application/json",
            }
        }
        try{
            const res=await axios.request(options);
            console.log(res);
        }catch(error){
            console.log(error);
        }
    }

    const sinAxios=()=>{

        fetch('http://localhost:3000/prueba',
            {
                method:"GET",
                headers:{
                    "Content-Type":"application/json",
                }
            }
        ).then(resp=>resp.json())
        .then(console.log)
        .catch(console.log)
    }
    return (
        <>
            <Modal></Modal>

            <Alertas></Alertas>

            <tblas></tblas>

        <button className = "bg-sky-500 hover:bg-sky-200">hola</button>

        </>
    )
    
}

