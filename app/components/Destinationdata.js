import React, { Component } from 'react';
import './Destistyle.css';
import img from '../assets/tajma.jpg'

class Destinationdata extends Component {
    render() {
        return (
            <div className='destiny'>
               
                <div className={this.props.className}>
                    <div className='desc-text'>
                        <h2>{this.props.heading}</h2>
                        <p>
                        {this.props.text}
                        </p>
                    </div>
                    <div className='Destinyimg'>
                        <img alt='img' src={this.props.img1} />
                        <img alt='img' src={this.props.img2} />
                    </div>
                </div>
            </div>
        );
    }
}

export default Destinationdata;
