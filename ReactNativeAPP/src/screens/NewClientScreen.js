import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { CardInput } from '../components/CardInput';
import Input from '../components/Input';
import { Feather, FontAwesome, Ionicons, SimpleLineIcons } from "@expo/vector-icons";
import { RadioButton, RadioCardSelector } from '../components/RadioButton';
import MultiSelectChips from '../components/MultiSelector';

// import { Container } from './styles';

const NewClientScreen = () => {

    const [tipoCliente, setTipoCliente] = useState();
    const { theme } = useTheme();

    return (
        <ScrollView>
            <View style={{ padding: 20 }}>
                <Text style={{ color: theme.colors.text, fontWeight: 'bold', fontSize: 20, textAlign: 'center', marginBottom: 20 }}>Cadastre um novo cliente </Text>

                <CardInput color='#F3E8FF' icon={<Feather name="users" size={24} color="#9810FA" />} title="Tipo de Cliente" subtitle="Selecione o tipo de pessoa">
                    <RadioCardSelector
                        selectedValue={tipoCliente}
                        onChange={setTipoCliente}
                        activeColor="#7C3AED"
                        options={[
                            {
                                label: "Pessoa Jurídica",
                                subtitle: "Empresas e organizações",
                                value: "pj",
                                icon: <Ionicons name="business" size={16} color="white" />,
                            },
                            {
                                label: "Pessoa Física",
                                subtitle: "Clientes individuais",
                                value: "pf",
                                icon: <Ionicons name="person" size={16} color="white" />,
                            },
                        ]}
                    />
                </CardInput>

                <CardInput color='#DBEAFE' icon={<Ionicons name="document-text-outline" size={24} color="#155DFC" />} title="Dados Basicos" subtitle="Informações principais do cliente">
                    <Input label='CNPJ' placeholder='00.000.000/0000-00' />
                    <Input marginTop={10} label='Nome' placeholder='Nome completo ou razão social' />
                    <Input marginTop={10} label='E-mail' placeholder='email@exemplo.com' />
                    <View style={{ flexDirection: 'row', gap: 10, justifyContent: 'space-between', marginTop: 10 }}>
                        <Input label='Telefone Principal' placeholder='(00) 00000-0000' />
                        <Input label='Telefone Secundario' placeholder='(00) 00000-0000' />
                    </View>
                </CardInput>

                <CardInput color='#DBFCE7' icon={<SimpleLineIcons name="location-pin" size={24} color="#00A63E" />} title="Endereço" subtitle="Localização do cliente">
                    <Input label='CEP' placeholder='00000-000' />
                    <Input marginTop={10} label='Endereço' placeholder='Rua, Avenida, etc.' />
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, gap: 10, width: 150 }}>
                        <Input style={{ width: '100%' }} label='Número' placeholder='123' />
                        <Input style={{ width: '100%' }} label='Complemento' placeholder='Apt, Sala...' />
                    </View>
                    <Input marginTop={10} label='Bairro' placeholder='Nome do Bairro' />
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, gap: 10, width: 150 }}>
                        <Input style={{ width: '100%' }} label='Cidade' placeholder='Cidade' />
                        <Input style={{ width: '100%' }} label='Estado' placeholder='UF' />
                    </View>
                </CardInput>

                <CardInput color='#FFEDD4' icon={<Feather name="briefcase" size={24} color="#F54A00" />} title="Informações Comerciais" subtitle="Dados sobre o negoócio do cliente">
                    <MultiSelectChips
                        single
                        options={[
                            { id: 1, label: "A" },
                            { id: 2, label: "B" },
                            { id: 3, label: "C" },
                            { id: 4, label: "D" },
                            { id: 5, label: "E" },
                            { id: 6, label: "F" },
                        ]}
                        backgroundColor="#FFFEFB"
                        borderColor="#FFD6A8"
                        chipColor="#fff"
                        chipBorder="#FFD6A8"
                        addButton='Vendedor'
                        addButtonColor='#823652'
                        marginTop={20}
                    // value={{ id: visitasParceiro[0].classificacaofin, label: visitasParceiro[0].classificacaofin }}
                    // onChange={(values) => setClassificacao(values)}
                    />

                    <MultiSelectChips
                        single
                        options={[
                            { id: 1, label: "A" },
                            { id: 2, label: "B" },
                            { id: 3, label: "C" },
                            { id: 4, label: "D" },
                            { id: 5, label: "E" },
                            { id: 6, label: "F" },
                        ]}
                        backgroundColor="#FFFEFB"
                        borderColor="#FFD6A8"
                        chipColor="#fff"
                        chipBorder="#FFD6A8"
                        addButton='Ramo de Atividade'
                        addButtonColor='#823652'
                        marginTop={20}
                    // value={{ id: visitasParceiro[0].classificacaofin, label: visitasParceiro[0].classificacaofin }}
                    // onChange={(values) => setClassificacao(values)}
                    />

                    <MultiSelectChips
                        single
                        options={[
                            { id: 1, label: "A" },
                            { id: 2, label: "B" },
                            { id: 3, label: "C" },
                            { id: 4, label: "D" },
                            { id: 5, label: "E" },
                            { id: 6, label: "F" },
                        ]}
                        backgroundColor="#FFFEFB"
                        borderColor="#FFD6A8"
                        chipColor="#fff"
                        chipBorder="#FFD6A8"
                        addButton='Produtos que trabalha'
                        addButtonColor='#823652'
                        marginTop={20}
                    // value={{ id: visitasParceiro[0].classificacaofin, label: visitasParceiro[0].classificacaofin }}
                    // onChange={(values) => setClassificacao(values)}
                    />

                    <MultiSelectChips
                        single
                        options={[
                            { id: 1, label: "A" },
                            { id: 2, label: "B" },
                            { id: 3, label: "C" },
                            { id: 4, label: "D" },
                            { id: 5, label: "E" },
                            { id: 6, label: "F" },
                        ]}
                        backgroundColor="#FFFEFB"
                        borderColor="#FFD6A8"
                        chipColor="#fff"
                        chipBorder="#FFD6A8"
                        addButton='Produtos que pretende trabalhar'
                        addButtonColor='#823652'
                        marginTop={20}
                    // value={{ id: visitasParceiro[0].classificacaofin, label: visitasParceiro[0].classificacaofin }}
                    // onChange={(values) => setClassificacao(values)}
                    />
                </CardInput>

                <TouchableOpacity
                    // onPress={onSave}
                    style={[styles.button, styles.saveButton]}
                >
                    <Text style={styles.saveText}>
                        Cadastrar Cliente
                    </Text>
                    <FontAwesome style={{ marginTop: 5 }} name="long-arrow-right" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

export default NewClientScreen;

const styles = StyleSheet.create({

    button: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center'
    },

    saveButton: {
        backgroundColor: '#334155',
        height: 48,
        flexDirection: 'row',
        marginTop: 20
    },

    saveText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 15,
        marginRight: 10
    },

    disabled: {
        opacity: 0.4
    }
});