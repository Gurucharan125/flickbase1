import { useEffect, useRef, useState } from "react";
import { AdminTitle, errorHelper, Loader } from "../../../../utils/tools";
import { useNavigate, useParams } from 'react-router'

/// FORMIK
import { formValues, validation } from './validationSchema'
import { useFormik, FieldArray, FormikProvider } from 'formik'


import WYSIWYG from '../../../../utils/from/tiptap'

/// REDUX
import { getCategories, getAdminArticle, editArticle } from '../../../../store/actions/articles'
import { useSelector, useDispatch } from 'react-redux'

// MUI
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import InputBase from '@mui/material/InputBase'
import IconButton from '@mui/material/IconButton'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import FormHelperText from '@mui/material/FormHelperText'
import InputLabel from '@mui/material/InputLabel';
import AddIcon from '@mui/icons-material/Add';
import { useField } from 'formik';


const EditArticle = () => {
    const articles = useSelector(state => state.articles);
    const dispatch = useDispatch();
    let navigate = useNavigate();
    const actorsRef = useRef();
    const [formData, setFormData] = useState(formValues);
    let { id } = useParams();

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formData,
        validationSchema: validation,
        onSubmit: (values) => {
            dispatch(editArticle({ ...values, _id: id }))
                .unwrap()
                .then(() => {
                    navigate('/dashboard/articles');
                })
        }
    })

    const handleEditorState = (state) => {
        formik.setFieldValue('content', state, true)
    }
    useEffect(() => {
        dispatch(getCategories());
        dispatch(getAdminArticle(id))
            .unwrap()
            .then(response => {
                if (response.article) {
                    const article = response.article;
                    setFormData({
                        title: article.title || '',
                        content: article.content || '',
                        excerpt: article.excerpt || '',
                        score: article.score || 0,
                        director: article.director || '',
                        actors: article.actors || [],
                        status: article.status || 'draft',
                        category: article.category?._id ? article.category._id : (article.category || '')
                    });
                }
            })
    }, [dispatch, id]);

    return (
        <>
            <AdminTitle title="Edit Article" />
            {articles.loading ?
                <Loader />
                :
                <form className="mt-3 article_form" onSubmit={formik.handleSubmit}>

                    <div className="form-group">
                        <TextField
                            style={{ width: '100%' }}
                            name="title"
                            label="Enter a title"
                            variant="outlined"
                            {...formik.getFieldProps('title')}
                            {...errorHelper(formik, 'title')}
                        />
                    </div>

                    <div className="form-group">
                        <WYSIWYG
                            setEditorState={(state) => handleEditorState(state)}
                            editorContent={formik.values.content}
                        />
                    </div>

                    <div className="form-group">
                        <TextField
                            style={{ width: '100%' }}
                            name="excerpt"
                            label="Enter a short desc"
                            variant="outlined"
                            {...formik.getFieldProps('excerpt')}
                            {...errorHelper(formik, 'excerpt')}
                            multiline
                            rows={4}
                        />
                    </div>

                    <Divider className="mt-3 mb-3" />

                    <div className="form-group">
                        <TextField
                            style={{ width: '100%' }}
                            name="score"
                            label="Enter a score"
                            variant="outlined"
                            {...formik.getFieldProps('score')}
                            {...errorHelper(formik, 'score')}
                        />
                    </div>

                    <div className="form-group">
                        <FormikProvider value={formik}>
                            <FieldArray
                                name="actors"
                                render={arrayHelpers => (
                                    <div>
                                        <Paper className='actors_form'>
                                            <InputBase
                                                inputRef={actorsRef}
                                                className="input"
                                                placeholder='Enter an actor'
                                            />
                                            <IconButton
                                                onClick={() => {
                                                    if (actorsRef.current.value !== '') {
                                                        arrayHelpers.push(actorsRef.current.value);
                                                    }
                                                    actorsRef.current.value = '';
                                                }}
                                            >
                                                <AddIcon />
                                            </IconButton>

                                            <div className="chip_container">
                                                {formik.values.actors.map((actor, index) => (
                                                    <div key={index}>
                                                        <Chip
                                                            label={`${index + 1}. ${actor}`}
                                                            color="primary"
                                                            onDelete={() => arrayHelpers.remove(index)}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </Paper>
                                    </div>
                                )}
                            />
                        </FormikProvider>
                    </div>

                    <div className="form-group">
                        <TextField
                            style={{ width: '100%' }}
                            name="director"
                            label="Enter a director"
                            variant="outlined"
                            {...formik.getFieldProps('director')}
                            {...errorHelper(formik, 'director')}
                        />
                    </div>

                    <Divider className="mt-3 mb-3" />

                    <FormControl fullWidth>
                        <InputLabel>Select a status</InputLabel>
                        <Select
                            name="status"
                            label="Select a status"
                            {...formik.getFieldProps('status')}
                            error={formik.errors.status && formik.touched.status ? true : false}
                        >
                            <MenuItem value=""><em>None</em></MenuItem>
                            <MenuItem value="draft">Draft</MenuItem>
                            <MenuItem value="public">Public</MenuItem>
                            <MenuItem value="published">Published</MenuItem>
                        </Select>
                        {formik.errors.status && formik.touched.status ?
                            <FormHelperText error={true}>
                                {formik.errors.status}
                            </FormHelperText>
                            : null}
                    </FormControl>

                    <Divider className="mt-3 mb-3" />

                    <FormControl fullWidth>
                        <InputLabel>Select a category</InputLabel>
                        <Select
                            name="category"
                            label="Select a category"
                            {...formik.getFieldProps('category')}
                            error={formik.errors.category && formik.touched.category ? true : false}
                        >
                            <MenuItem value=""><em>None</em></MenuItem>
                            {articles.categories && Array.isArray(articles.categories) ?
                                articles.categories.map(item => (
                                    <MenuItem key={item._id} value={item._id}>
                                        {item.name}
                                    </MenuItem>
                                ))
                                :
                                <MenuItem value=""><em>None</em></MenuItem>
                            }
                        </Select>
                        {formik.errors.category && formik.touched.category ?
                            <FormHelperText error={true}>
                                {formik.errors.category}
                            </FormHelperText>
                            : null}
                    </FormControl>

                    <Divider className="mt-3 mb-3" />

                    {articles.loading ?
                        <Loader />
                        :
                        <Button
                            variant="contained"
                            color="primary"
                            type="submit"
                        >
                            <span>Edit article</span>
                        </Button>
                    }

                </form>
            }
        </>

    )
}


export default EditArticle