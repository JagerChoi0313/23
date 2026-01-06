//useEffect
//useEffect是一个React Hook函数，用于在React组件中创建不是由事件引起而是由渲染本身引起的操作
//比如发送AJAX请求，更改DOM等等

//useEffect通俗来说就是：等组件渲染到屏幕上后，再去做一些额外的事情

//常见使用场景
//useEffect(()=>{
// 这里写的是“渲染之后要做的事情”
//比如：
//1.获取数据(AJAX请求)   AJAX是“Asynchronous javaScript And XML的缩写，中文意思是”异步的JavaScript
//2.手动修改DOM          和XML  最通俗的解释是：AJAX在不刷新整个网页的情况下，偷偷和服务器交换数据，然后
//3.设置定时器                                 只更新网页的某一部分
//4.订阅事件     
//  },[])

//一句话总结：useEffect=组件渲染完毕后->执行了一些副作用（比如获取数据，操作DOM）
//相当于把“渲染UI”和“做额外事情”分开了

//需求：在组件渲染完毕之后，立刻从服务端获取频道列表数据并显示到页面中
//语法：useEffect=(()=>{},[])
//参数1是一个回调函数，可以把它叫做副作用函数，在函数内部可以放置要执行的操作
//参数2是一个数组（可选参），在数组里面放置依赖项，不同的依赖项会影响第一个参数函数的执行
//当是一个空数组的时候，副作用函数只会在组件渲染完毕之后执行一次
import {useState} from 'react'


import {useEffect} from 'react'

const URL='http://geek.itheima.net/v1_0/channels'


function App(){

const[list,setList]=useState([]) //list初始值为空数组 []

useEffect(()=>{
  //额外的操作 获取频道列表
   async function getList(){ 
    //异步函数
    //异步函数是使用 async 关键字声明的函数，
   // 它允许你在函数内部使用 await 关键字来等待异步操作完成，
   // 而不阻塞整个程序的执行。

   // 1. await 等待fetch完成
   const res = await fetch(URL) //向API发送请求  fetch 发送 HTTP 请求到 API
   // 这行会"暂停"执行，但不会阻塞React组件
   
   // 2. 上一步完成后，继续执行这里
   const jsonRes=await res.json()//将响应解析为JSON格式  等待响应并解析 JSON
   // 等待JSON解析
   
   console.log(jsonRes)

   // 3. 数据准备好后更新状态  触发组件重新渲染
   setList(jsonRes.data.channels)//将获取的数据更新到状态中
  }
  getList()//调用异步函数 //异步操作在 useEffect 内部处理，不阻塞渲染
},[])
  return(
    <div>
      This is App
      <ul>
        {list.map(item=><li key={item.id}>{item.name}</li>)}
      </ul>
    </div>
  )
}

export default App