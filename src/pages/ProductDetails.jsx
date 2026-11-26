import { useParams } from 'react-router-dom'

function ProductDetails() {
  const { id } = useParams()

  return (
    <main>
      <h1>Product Details</h1>
      <p>Product details placeholder for item {id ?? '1'}.</p>
    </main>
  )
}

export default ProductDetails
