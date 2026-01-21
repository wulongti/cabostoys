"use client";
import React, { useEffect, useState } from 'react';
import Link from "next/link";
import { auth, googleProvider, db } from "../firebase-config";
import { collection, getDocs, query, where, addDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loading from '../components/loading';
import { useStorage } from '../components/helpers';
import "./login.scss";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loggedin, setLogin] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [isAdmin, setIsAdmin] = useState<boolean>(false);
    const userCollectionRef = collection(db, "users");
    const {getItem, setItem, removeItem} = useStorage();

    const signIn = async () => {
        console.log('signIn()');
        setLoading(true);
        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential)=>{
                const user = userCredential.user;
                console.log(user);
                setLogin(true);
                setLoading(false);
                checkAdmin(auth.currentUser?.email,auth.currentUser?.uid);
            })
            .catch((error)=>{console.error(error.message)});
            // .catch((error)=>{console.error(error.code, error.message)});
    };

    const signInWithGoogle = async () => {
        console.log('signInWithGoogle()');
        setLoading(true);
        signInWithPopup(auth, googleProvider)
            .then(()=>{
                setLogin(true);
                setLoading(false);
                checkAdmin(auth.currentUser?.email,auth.currentUser?.uid);
            })
            .catch((error)=>{console.error(error.code, error.message)});
    };

    const signOutUser = async () => {
        console.log('signOut()');
        setLoading(true);
        signOut(auth)
            .then(()=>{
                setLogin(false);
                setLoading(false);
                setIsAdmin(false);
                removeItem('isAdmin','local');
            })
            .catch((error)=>{console.error(error.code, error.message)});
    };

    const checkAdmin = async (email:string|null|undefined, UID:string|null|undefined) => {
        console.log(`checkAdmin(${email},${UID})`);
        await getDocs(query(userCollectionRef, where("userid","==",UID)))
            .then((QuerySnapshot)=> {
                const newData : any[] = QuerySnapshot.docs
                    .map((doc) => ({...doc.data() as {admin:boolean}, id: doc.id,}));
                //console.log(newData);
                if (!newData) {
                    //no result in the users table so we should add one
                    newUser(email,UID);
                } else {
                    //console.log(newData[0].admin); //is the user an admin?
                    if (newData[0].admin) {
                        setItem('isAdmin','true','local');
                        setIsAdmin(true);//why isn't this actually setting the var?
                        console.log(`isAdmin?:${isAdmin}`);
                        setItem('loggedin','true','local');
                        setLogin(true);//this one isn't either
                        console.log(`loggedin: ${loggedin}`);
                    } 
                }
            })
            .catch((error)=> {console.error(error.code, error.message)}
        );
    }

    const newUser = async (email:string|null|undefined, UID:string|null|undefined) => {
        console.log('newUser()');
        await addDoc(userCollectionRef, {
            admin: false,
            email,
            userid: UID
        })
        .catch((error)=> {console.error(error.code, error.message)});
        setItem('loggedin','true','local');
        setLogin(true);
        console.log(`loggedin: ${loggedin}`);
    }

    useEffect(() => {
        auth.currentUser && setLogin(true);
        getItem('isAdmin','local')==='true' && setIsAdmin(true);
        console.log(`isAdmin?:${isAdmin}`,auth.currentUser);
    }, []);

    return (
        <>
            <Header />
            <nav className="login">
                {!loggedin ? 
                    <>
                        <h2 className="login__headline">Sign in with socials</h2>
                        <button
                            className="login__button google"
                            onClick={()=>{signInWithGoogle()}}>
                            Login with Google
                        </button>
                        <div className="login__email">
                            <h2 className="login__headline">Or sign in with email</h2>
                            <label htmlFor="login_email-user">Email Address:</label>
                            <input type="email"
                                name="login_email-user"
                                className="login__email-user"
                                placeholder="Email..."
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <label htmlFor="login_email-password">Password:</label>
                            <input type="password"
                                name="login_email-password"
                                className="login__email-pass"
                                placeholder="Password..."
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button className="login__button" onClick={()=> signIn()}>Sign In</button>
                            <div className="login__email-note">If an account does not exist, one will be created</div>
                        </div>
                    </>
                :
                    <>
                        <Link
                            className="button"
                            href="/events">
                            Events
                        </Link>
                        <Link
                            className="button"
                            href="/socials">
                            Social Links
                        </Link>
                        <button
                            className="login__button signout"
                            onClick={()=>{signOutUser()}}>
                            Sign Out
                        </button>
                    </>
                }
            </nav>
            <Footer />
            <Loading loading={loading} />
        </>
    );
}