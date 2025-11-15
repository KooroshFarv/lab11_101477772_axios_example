import React, {Component} from "react";
import axios from 'axios';
import {Table, Container} from 'react-bootstrap'



export default class PersonList extends Component {
    state = {
        persons: []
    }

    componentDidMount() {
        axios
        .get("https://randomuser.me/api/?results=10")
        .then((res) => {
            const persons = res.data.results
            this.setState({persons})
        })
        .catch((error) => console.log('error fetching', error))
    }

    render() {
        return (
            <Container className="mt-6">
                <h2> Random users</h2>
                <table>
                    <thead>
                        <tr>
                            <th>pictures</th>
                            <th>name</th>
                            <th>email</th>
                            <th>country</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.persons.map((p, index) => (
                            <tr key={index}>
                                <td>

                                <img 
                                src={p.picture.thumbnail}
                                />
                                </td>
                                <td>{p.name.first} {p.name.last}</td>
                                <td>{p.email}</td>
                                 <td>{p.location.country}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Container>
        )
    }
}