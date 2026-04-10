"use client";
import React, { Component } from 'react'
import Link from 'next/link'
import "./Navbarstyle.css"
import { MenuItems } from './multi';
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
class Navbar extends Component{
    state= {clicked:false};

    handleClick = () => {
        this.setState({clicked: !this.state.clicked});
    }

    handleSignUpClick = () => {
        console.log("Sign Up button clicked");
    }

    render(){
        return(
            <nav className='NavbarItems'>
                <h1 className='Navbar-logo'>
                    SANCHARA
                </h1>

                <div className='MenuIcons' onClick={this.handleClick}>
                    <i className={this.state.clicked ? "fas fa-times":"fas fa-bars"}></i>
                </div>

                <ul className={this.state.clicked ? "Nav-Menu active" : "Nav-Menu" }>
                    {MenuItems.map((item,index)=>{
                        return(
                            <li key={index}>
                                <Link className={item.cName} href={item.url}>
                                    <i className={item.icon}></i>{item.title}
                                </Link>
                            </li>
                        )
                    })}
                    <li>
                    <SignedOut>
                        <Link href="/sign-up" className="Nav-link">
                            <i className="fas fa-user-plus"></i> Sign Up
                        </Link>
                    </SignedOut>
                    
                <SignedIn>
{this.props.isAdmin && (
                          <Link href="/admin/pagepackages" className="Nav-link">
                            <i className="fas fa-tools"></i> Admin
                          </Link>
                        )}
                    <UserButton />
                </SignedIn>
                    </li>
                </ul>

            </nav>
        )
    }
}

export default Navbar;
