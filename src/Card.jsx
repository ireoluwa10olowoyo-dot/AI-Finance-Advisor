import PropTypes from 'prop-types'

function Card(props){

    return(
    <>
    <div className="relative w-full overflow-hidden bg-white shadow-md rounded-xl h-90 p-10">
        <img className="w-20 h-20" src={props.image}></img>
        <h1 className="mt-6 text-2xl font-bold text-green-700 sm:mt-10">{props.feature}</h1>
        <ol className="mt-6 text-base text-green-600 text-lg">
            <li className="mb-3  ">{props.pointOne}</li>
            <li className="mb-10 ">{props.pointTwo}</li>
        </ol>
    </div>
    </>
    )

}
Card.propTypes ={
    image:PropTypes.string,
    feature:PropTypes.string,
    pointOne:PropTypes.string,
    pointTwo:PropTypes.string
}
export default Card