"use client";
import React, { useState, useEffect } from 'react';
import { db } from '../firebase-config';
import { getDocs, collection, doc, updateDoc, addDoc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { useStorage } from '../components/helpers';
import {encode, decode} from 'html-entities';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MessageModal from '../components/messagemodal';
import Loading from '../components/loading';
import './about.scss';

export default function About() {
    //for setting login state
    const {getItem} = useStorage();
    const [loggedin] = useState(getItem('loggedin','local'));
    const [isAdmin] = useState(getItem('isAdmin','local'));
        
    //for accessing the about firebase
    const [aboutList, setAboutList] = useState<any>([]);
    const aboutCollectionRef = collection(db, "about");

};
