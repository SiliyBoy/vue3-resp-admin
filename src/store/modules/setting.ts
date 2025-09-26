import { defineStore } from "pinia";

let useLayOutSettingStore=defineStore('settingStore',{
    state:()=>{
        return {
            fold:false,
            is_refresh:false
        }
    }

})

export default useLayOutSettingStore