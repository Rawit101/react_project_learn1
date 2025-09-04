import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// const User = {
//   name: 'Nick Woltemade',
//   imageurl: 'https://images.ctfassets.net/9ec6988xevcz/41jAxj31lgk0Huy7BtW5Al/db0da8723418905e88001dfee8851f5a/Nick_Woltemade_The_Story_So_Far.jpg?fm=webp&fit=fill&f=top&w=1920&h=1440&q=75',
//   imageSize: 150,
//   job: 'Football Player',
//   club: 'Newcastle United',
//   position: 'Striker',
//   number: 27,
// }

// export default function Profile() {
//   return (
//     <div>
//       <h2>{User.name}</h2>
//       <img
//         className='avatar'
//         src={User.imageurl}
//         alt={'Photo of ' + User.name}
//         style={
//           {
//             width: User.imageSize,
//             height: User.imageSize,
//           }
//         }
//       />
//       <h4>Job: {User.job}</h4>
//       <h4>Club: {User.club}</h4>
//       <h4>Position: {User.position}</h4>
//       <h4>Number: {User.number}</h4>
//     </div>
//   )
// }

// const product = [
//   { title: 'Cabbage', id: 1, price: '$2.00', isFruit: false },
//   { title: 'Garlic', id: 2, price: '$1.00', isFruit: false },
//   { title: 'Apple', id: 3, price: '$1.50', isFruit: true }
// ]

// export default function ProductList() {
//   const listItem = product.map(product =>
//     <li
//       key={product.id}
//       style={{
//         color: product.isFruit ? 'red' : 'white'
//       }}
//     >
//       {product.title}
//     </li>,
//   )

//   return (
//     <ul>{listItem}</ul>
//   )
// }


// export default function App() {
//   return (
//     <div>
//       <h1>Click me dude!!</h1>
//       <MyButton />
//     </div>
//   )
// }

// function MyButton() {
//   const [count, setCount] = useState(0)

//   function handleClick() {
//     setCount(count + 1)
//   }

//   return (
//     <button onClick={handleClick}>
//       Click {count} Me
//     </button>
//   )
// }


// let content
// if (isLoggedIn) {
//   content = <AdminPanel />
// } else {
//   content = <LoginForm />
// }
// return (
//   <div>
//     {content}
//   </div>
// )


const PetInfo = {
  title: 'Dog',
  imageurl: 'https://fr.lassie.co/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fr208a72kad0m%2F3xeZJC00nokqS5ewcVJlDl%2F44c925764bd916c455615aceed2bd2e9%2Fimage.png&w=3840&q=75',
  imageSize: 150,
  breed: 'Labrador',
  age: 3,
  color: 'Yellow',
}



export default function Pet() {
  return (
    <div>
      <h2 className='pet-title'>{`Hello !! ${PetInfo.title}`}</h2>
      <img className='pet-img' src={PetInfo.imageurl} alt={`Photo of ${PetInfo.title}`} />
      <h4 className='pet-info'>Breed: {PetInfo.breed}</h4>
      <h4 className='pet-info'>Age: {PetInfo.age} years</h4>
      <h4 className='pet-info'>Color: {PetInfo.color}</h4>
    </div>
  )
}

