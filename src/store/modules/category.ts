import {defineStore} from 'pinia'
// @ts-ignore
import {reqCG1,reqCG2,reqCG3} from '@/api/product/attr/index'
// @ts-ignore 请求返回回的数据
import type {categoryResponseData} from '@/api/attr/type'
import type {categoryState} from './types/type'

let useCategoryStore=defineStore('categoryStore',{
    state:():categoryState=>{
        return {
            // 发起第一次请求后的id
            c1ID:'',
            c2ID:'',
            c3ID:'',
            c1Arr:[],
            c2Arr:[],
            c3Arr:[],
        }
    },
    actions:{
        // 请求一级的数据
        async getCG1(){
            let result:categoryResponseData=await reqCG1()
            if(result.code==200){
                this.c1Arr=result.data;
            }
        },
        async getCG2(){
            let result:categoryResponseData=await reqCG2(this.c1ID)
            if(result.code==200){
                this.c2Arr=result.data;
            }
        },
        async getCG3(){
            let result:categoryResponseData=await reqCG3(this.c2ID)
            if(result.code==200){
                this.c3Arr=result.data;
            }
        },
    },
    getters:{

    }
  
})

export default useCategoryStore;
