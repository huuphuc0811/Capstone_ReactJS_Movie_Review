import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'
import { detailMovie } from './slice';

export default function DetailPage() {
    const state = useSelector((state) => state.detailMovieReducer);
    const dispatch = useDispatch()
    const { id } = useParams();

    useEffect(() => {
        dispatch(detailMovie(id));
    }, [id])
    if (state.loading) return <p>Loading ...</p>
    return (
        <div>
            <h1>DetailPage : {state.data?.tenPhim}</h1>
        </div>
    )
}
