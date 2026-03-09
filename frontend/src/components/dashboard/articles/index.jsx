import { AdminTitle } from '../../../utils/tools'
import { useNavigate as Navlink } from 'react-router'
import Button from '@mui/material/Button'
import AddIcon from '@mui/icons-material/Add';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';

const AdminArticles = () => {
    const articles = useSelector(state => state.articles);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getAdminArticles());
    }, [dispatch]);
    return (
        <div>
            <AdminTitle title="Articles" />
            <div className="container mb-5 br-3">
                <Button
                    variant="contained"
                    color="primary"
                    startIcon={<AddIcon />}
                    onClick={() => Navlink('/dashboard/articles/add')}
                >
                    Add Article
                </Button>
            </div>

        </div>
    );
};

export default AdminArticles;      
