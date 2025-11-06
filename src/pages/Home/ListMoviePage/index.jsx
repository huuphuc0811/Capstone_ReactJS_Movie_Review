import React, { useEffect } from 'react'
import Movie from './movie'
import { useDispatch, useSelector } from 'react-redux'
import { fetchData } from './slice'
import Loader from '../../../components/Loader'

export default function ListMoviePage() {
    const state = useSelector((state) => state.listMovieReducer)
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchData());
    }, []);
    const renderListMovie = () => {
        const { data } = state;
        return data?.map((item) => {
            return <Movie key={item.maPhim} data={item} />
        })
    }
    if (state.loading) return <Loader />
    return (
        <div className='grid grid-cols-4 gap-2 mx-auto container'>
            {renderListMovie()}
        </div>
    )
}
