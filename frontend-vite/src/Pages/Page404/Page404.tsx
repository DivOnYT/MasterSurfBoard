import React, { Component } from 'react';
import './Page404.css';

class Page404 extends Component{
    render() {
        document.title = "Not Found 404"
        return (
            <div>
                <button>Page 404</button>
            </div>
        );
    }
}

export default Page404;
