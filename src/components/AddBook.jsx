import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AddBook = () => {
    const [book, setBook] = useState({
        bookId: 0,
        bookName: "",
        author: "",
        imgUrl: "",
        category: "",
        genre: "",
        price: '',
        stockCount: 0
    })
    const myNavi = useNavigate()
    function handleChange(e) {

        setBook({
            ...book, [e.target.name]: e.target.name === 'bookId' || e.target.name === 'price' || e.target.name === 'stockCount'
                ? Number(e.target.value) : e.target.value
        })
    }
    async function addBook(e) {
        e.preventDefault();
        try {
            const res = await axios.get(`http://localhost:5000/books?bookId=${book.bookId}`);
            if (res.data.length === 0) {
                const addedBook = await axios.post('http://localhost:5000/books', book)
                if (addedBook) {
                    alert('Added Successfully')
                    myNavi('/')
                    setBook({
                        bookId: 0,
                        bookName: "",
                        author: "",
                        imgUrl: "",
                        category: "",
                        genre: "",
                        price: '',
                        stockCount: 0
                    })
                }
            } else {
                alert('Book already exists')
            }
        } catch (error) {
            console.log(error)
        }
    }


    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-7 col-md-9">
                    <div className="card shadow-lg border-0 rounded-4">
                        <div className="card-header bg-success text-white text-center py-3 rounded-top-4">
                            <h3 className="mb-0"> Add New Book</h3>
                        </div>

                        <div className="card-body p-4">
                            <form onSubmit={addBook}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Book ID</label>
                                    <input type="text" value={book.bookId} name="bookId" onChange={handleChange} placeholder="Enter Book ID" className="form-control" required/>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Book Name</label>
                                    <input type="text" value={book.bookName} name="bookName" onChange={handleChange} placeholder="Enter Book Name" className="form-control" required/>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Author</label>
                                    <input type="text" value={book.author} name="author" onChange={handleChange} placeholder="Enter Author Name" className="form-control"  required/>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Image URL</label>
                                    <input type="text" value={book.imgUrl} name="imgUrl" onChange={handleChange} placeholder="Enter Image URL" className="form-control" required/>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Category</label>
                                    <select name="category" value={book.category} onChange={handleChange} className="form-select">
                                        <option value="">Select Category</option>
                                        <option value="fiction">Fiction</option>
                                        <option value="non-fiction">Non Fiction</option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Genre</label>
                                    <input type="text" value={book.genre} name="genre" onChange={handleChange} placeholder="Enter Genre" className="form-control" required/>
                                </div>

                                <div className="row">

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">Price</label>
                                        <input type="text" value={book.price} name="price" onChange={handleChange} placeholder="Enter Price" className="form-control" required/>
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">Stock Count</label>
                                        <input type="text" value={book.stockCount} name="stockCount" onChange={handleChange} placeholder="Enter Stock Count" className="form-control" required/>
                                    </div>

                                </div>
                                <div className="d-flex justify-content-between mt-4">

                                    <button className="btn btn-outline-secondary px-4" onClick={() => myNavi(-1)}> Back</button>
                                    <button type="submit" className="btn btn-success px-4">+ Add Book</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default AddBook