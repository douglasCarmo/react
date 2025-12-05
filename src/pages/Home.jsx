import Banner from "../components/Banner"
import ItemCard from "../components/ItemCard"
import card1 from "../assets/img/banho-tosa.jpg"
import card2 from "../assets/img/vacina-cachorro.jpg"
import card3 from "../assets/img/hotel-para-cachorros.jpg"
import card4 from "../assets/img/adestramento.jpg"


function Home(){
    return(
        <>
        <Banner/>
      <div className="container py-5">
        <div className="row">
            <ItemCard imagem={card1} texto="Banho e Tosa" titulo="Banho e Tosa"/>
            <ItemCard imagem={card2} texto="Vacina cachorro" titulo="Vacina Cachorro"/>
            <ItemCard imagem={card3} texto="Hotel Risorte" titulo="Hotel Risorte"/>
            <ItemCard imagem={card4} texto="Adestramento" titulo="Adestramento"/>

        </div>
      </div>
        </>
    )
}

export default Home