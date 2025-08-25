
import ReactDOM from 'react-dom/client'
import Header from './Header';
import Restaurant from './Restaurant'

const App = () =>{
    return(
        <>
        <div>
            <Header/>
            <Restaurant/>
        </div>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>)