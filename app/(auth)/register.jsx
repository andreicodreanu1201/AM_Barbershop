import { StyleSheet , Pressable, Text, View, TextInput, TouchableWithoutFeedback, Keyboard } from 'react-native'
import React, { useState } from 'react'
import { useUser } from '/Users/andreicodreanu/am_barbershop/hooks/useUser.js'
import { Link } from 'expo-router'

const Register = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [name, setName] = useState('')

    const { register } = useUser()

    const handleSubmit = async () => {
        setError(null)

        try {
            await register(email, password, name)
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#161616' }}>
                <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#ECDBBA', marginBottom: 20 }}>Register</Text>
                <TextInput
                    style={{ width: '80%', padding: 10, borderWidth: 1, borderColor: '#C84B31',
                    borderRadius: 8, marginBottom: 20, backgroundColor: '#C84B31', borderLeftWidth: 8,
                    borderLeftColor: '#2D4263', }}
                    placeholder="Email"
                    placeholderTextColor="#ECDBBA"
                    keyboardType='email-address'
                    autoCapitalize='none'
                    value={email}
                    onChangeText={setEmail}
                />

                <TextInput
                    style={{ width: '80%', padding: 10, borderWidth: 1, borderColor: '#C84B31', borderRadius: 8,
                    marginBottom: 20, backgroundColor: '#C84B31', borderLeftWidth: 8,
                    borderLeftColor: '#2D4263', }}
                    placeholder="Password"
                    placeholderTextColor="#ECDBBA"
                    autoCapitalize='none'
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <TextInput
                    placeholder="Name"
                    placeholderTextColor="#ECDBBA"
                    value={name}
                    onChangeText={setName}
                    style={{
                        width: '80%',
                        padding: 10,
                        borderWidth: 1,
                        borderColor: '#C84B31',
                        borderRadius: 8,
                        marginBottom: 20,
                        backgroundColor: '#C84B31',
                        borderLeftWidth: 8,
                        borderLeftColor: '#2D4263',
                    }}
                />


                <Pressable onPress={handleSubmit}>
                    <View style={{ backgroundColor: '#2D4263', padding: 15, borderRadius: 8, width: '80%', alignItems: 'center' }}>
                        <Text style={{ color: '#ECDBBA', fontSize: 18 }}>Register</Text>
                    </View>
                </Pressable>

                {error ? <Text style={{ color: 'red', marginTop: 20 }}>{error}</Text> : null}

                <Link href="/(auth)/login" style={{ marginTop: 20, color: '#C84B31', fontSize: 16 }}>
                    Already have an account? Login here
                </Link>
            </View>
        </TouchableWithoutFeedback>
    )
}

export default Register
