import { useState } from 'react'
import './App.css'

const checkBoxesData = [
{
  id: 1,
  name: 'Fruits',
  children: [
    {
    id: 2, 
    name: 'parent',
  },
  {
    id: 3, 
    name: 'parent',
  }
]
},
{
  id: 4,
  name: 'Vegetables',
  children: [{
    id: 5, 
    name: 'parent',
    children: [{
      id: 6, 
      name: 'child',
      children: [{
        id: 7, 
        name: 'grandChild',
      },
      {
        id: 8, 
        name: 'grandChild',
      }]
    },
  ]
  },
]
}
]

function App() {

const [checked, setChecked] = useState({})
  return (
    <div>
       <CheckBox 
       data={checkBoxesData}
       checked={checked}
       setChecked={setChecked}/>
    </div>
  )
}

function CheckBox({data, checked, setChecked}){

  const handleChange = (isChecked,node) => {
    setChecked((prev) => {
      const newState = {...prev, [node.id]: isChecked}
      const updateNode = (node) => {
        node.children?.map((child) => {
          newState[child.id] = isChecked
          child?.children && updateNode(child)
        })
      }
      updateNode(node)

      const verifyNode = (data) => {
        if(!data.children) return newState[data.id] || false
        const checkEveryNode = data.children.every((node) => verifyNode(node))
        newState[data.id] = checkEveryNode
        return checkEveryNode
      }

      checkBoxesData.map((data) => verifyNode(data))

      return newState
    })
  }


  return(
    <div>
    {data.map((node) =>     
    <div className='pl-9 py-2'>
    <div className='flex gap-2 items-center'>
      <input 
      type='checkbox'
      className='w-4 h-4 rounded-full cursor-pointer'
      checked={checked[node.id]}
      onChange={(e)=>handleChange(e.target.checked,node)}
      />
      <p className='text-white'>{node?.name}</p>
    </div>
    {node?.children && 
    <CheckBox 
    data={node?.children}
    checked={checked}
    setChecked={setChecked}
    />}
    </div>)
    }
    </div>
  )
}

export default App
