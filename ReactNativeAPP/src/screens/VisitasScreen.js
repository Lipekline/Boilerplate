import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Button, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Container from '../components/Container';
import { useTheme } from '../theme/ThemeContext';
import { MaterialIcons, Feather, FontAwesome, Ionicons, FontAwesome6, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { clearHome, fetchVisitasParceiro } from '../store/slices/homeSlice';
import Card from '../components/Card';
import Input from '../components/Input';
import ProgressBar from '../components/ProgressBar';
import MultiSelectChips from '../components/MultiSelector';
import Separador from '../components/Separador';
import CheckboxItem from '../components/CheckboxItem';
import Stepper from '../components/Stepper';
import Progress from '../components/Progress';
import ToastManager, { Toast } from 'toastify-react-native'
import StepActions from '../components/StepperActions';
import CustomCheckbox from '../components/CustomCheckbox';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import VisitasSkeleton from '../components/Skeletons/VisitasSkeleton';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import ValidationModal from '../components/ValidationModal';


const VisitasScreen = () => {

    const [codparc, setCodparc] = useState();
    const [justificativa, setJustificativa] = useState('');
    const [relato, setRelato] = useState('');
    const [semWhatsapp, setSemWhatsapp] = useState(false);
    const [loadingSearch, setLoadingSearch] = useState(false);

    const [opcoesFinanceiro, setOpcoesFinanceiro] = useState([]);
    const [opcoesComercial, setOpcoesComercial] = useState([]);
    const [opcoesLogistica, setOpcoesLogistica] = useState([]);

    const [ramoAtividade, setRamoAtividade] = useState([]);
    const [produtosTrabalha, setProdutosTrabalha] = useState([]);
    const [produtosPretende, setProdutosPretende] = useState([]);
    const [vendedor, setVendedor] = useState([]);
    const [classificacao, setClassificacao] = useState([]);
    const [kmAtual, setKmAtual] = useState('');
    const [contatos, setContatos] = useState(visitasParceiro?.[0]?.whatsapp || []);

    const [isAdSiteChecked, setIsAdSiteChecked] = useState(false);
    const [financeiroCredito, setIsFinanceiroCredito] = useState(false);
    const [financeiroDivida, setIsFinanceiroDivida] = useState(false);
    const [financeiroParceiroFechou, setIsFinanceiroParceiroFechou] = useState(false);

    const [comercialFaltaContato, setComercialFaltaContato] = useState(false);
    const [comercialInteresseDisplay, setComercialInteresseDisplay] = useState(false);
    const [comercialInteresseTreinamento, setComercialInteresseTreinamento] = useState(false);
    const [comercialMostrouAmostras, setComercialMostrouAmostras] = useState(false);
    const [comercialApresentouB2B, setComercialApresentouB2B] = useState(false);

    const [logisticaMaterialDanificado, setLogisticaMaterialDanificado] = useState(false);
    const [logisticaNaoEntrega, setLogisticaNaoEntrega] = useState(false);

    // Erros
    const [modalVisible, setModalVisible] = useState(false)
    const [validationErrors, setValidationErrors] = useState([])
    const [errorJustificativa, setErrorJustificativa] = useState();
    const [errorRelato, setErrorRelato] = useState();
    const [errorKM, setErrorKM] = useState();
    const [errorRamo, setErrorRamo] = useState();


    const [currentStep, setCurrentStep] = useState(1);

    const [date, setDate] = useState(new Date());
    const [visible, setVisible] = useState(false);

    const { navigate } = useNavigation();

    const steps = [
        {
            id: 1,
            title: "Dados do Parceiro",
            subtitle: "Informações básicas",
        },
        {
            id: 2,
            title: "Contato",
            subtitle: "E-mail, telefone e WhatsApp",
        },
        {
            id: 3,
            title: "Produtos",
            subtitle: "Ramo e produtos",
        },
        {
            id: 4,
            title: "Departamentos",
            subtitle: "Financeiro, comercial e logística",
        },
        {
            id: 5,
            title: "Relatos",
            subtitle: "Relato e justificativa",
        },
    ];


    const { theme, themeMode } = useTheme();
    const styles = createStyles(theme);
    const dispatch = useDispatch();
    const navigation = useNavigation();

    useEffect(() => {
        const unsubscribe = navigation.addListener('beforeRemove', (e) => {
            dispatch(clearHome());
        });

        return unsubscribe;
    }, [navigation]);

    const handleSearchVisitar = () => {
        setLoadingSearch(true);
        setCurrentStep(1)
        dispatch(fetchVisitasParceiro({ codparc: Number(codparc) }))
            .unwrap()
            .then((dados) => {
                setLoadingSearch(false);
            });
    };

    const visitasParceiro = useSelector(
        (state) => state.home.visitasParceiro
    );

    const ramoRef = useRef();
    const kmRef = useRef();
    const relatoRef = useRef();
    const justificativaRef = useRef();

    const scrollToField = (field) => {

        switch (field) {

            case "ramo":
                setCurrentStep(3)
                ramoRef.current?.scrollIntoView()
                break

            case "km":
                setCurrentStep(2)
                kmRef.current?.scrollIntoView()
                break

            case "relato":
                relatoRef.current?.scrollIntoView()
                break

            case "justificativa":
                justificativaRef.current?.scrollIntoView()
                break

        }

    }

    const validateFields = () => {

        let errors = []

        if (!ramoAtividade.length)
            errors.push({
                field: "ramo",
                label: "Ramo",
                message: "Selecione o ramo de atividade"
            })

        setErrorRamo("Selecione o ramo de atividade")

        if (!kmAtual.length)
            errors.push({
                field: "km",
                label: "Km Atual do Veículo",
                message: "Informe a quilometragem atual"
            })
        setErrorKM("Informe a quilometragem atual")

        if (!relato.length)
            errors.push({
                field: "relato",
                label: "Relato",
                message: "Descreva a visita"
            })
        setErrorRelato("Informe o relato da visita")

        if (!justificativa.length)
            errors.push({
                field: "justificativa",
                label: "Justificativa",
                message: "Informe a justificativa"
            })
        setErrorJustificativa("Informe a justificativa")

        return errors
    }

    useEffect(() => {
        if (visitasParceiro?.length) {
            const inicialRamo = visitasParceiro[0].infoextra
                .filter((item) => item.pai === 'Ramo de atividade')
                .map((item) => ({
                    id: item.codtipo,
                    label: item.tipoparceiro
                }));

            setRamoAtividade(inicialRamo);
        }
        if (visitasParceiro?.length > 0) {
            setIsAdSiteChecked(visitasParceiro[0].interesseadsite === 'S');
            setIsFinanceiroCredito(visitasParceiro[0].interessefinanceirocredito === 'S');
            setIsFinanceiroDivida(visitasParceiro[0].interessefinanceirodivida === 'S');
            setIsFinanceiroParceiroFechou(visitasParceiro[0].fechou === 'S');

            setComercialFaltaContato(visitasParceiro[0].faltacontato === 'S');
            setComercialInteresseDisplay(visitasParceiro[0].interessedisplay === 'S');
            setComercialInteresseTreinamento(visitasParceiro[0].treinamentos === 'S');
            setComercialMostrouAmostras(visitasParceiro[0].mostrouamostra === 'S');
            setComercialApresentouB2B(visitasParceiro[0].mostroub2b === 'S');

            setLogisticaMaterialDanificado(visitasParceiro[0].materialdanificado === 'S');
            setLogisticaNaoEntrega(visitasParceiro[0].naoentrega === 'S');
        }
    }, [visitasParceiro]);

    useFocusEffect(
        useCallback(() => {

            return () => {

                setKmAtual("")
                setRelato("")
                setJustificativa("")
                setCodparc("")
            }

        }, [])
    )



    useEffect(() => {
        if (visitasParceiro?.length) {
            const inicialTrabalha = visitasParceiro[0].infoextra
                .filter((item) => item.pai === 'Produtos que cliente trabalha')
                .map((item) => ({
                    id: item.codtipo,
                    label: item.tipoparceiro
                }));

            setProdutosTrabalha(inicialTrabalha);
        }
    }, [visitasParceiro]);

    useEffect(() => {
        if (visitasParceiro?.length) {
            const inicialPretende = visitasParceiro[0].infoextra
                .filter((item) => item.pai === 'Produtos que cliente pretende trabalhar')
                .map((item) => ({
                    id: item.codtipo,
                    label: item.tipoparceiro
                }));

            setProdutosPretende(inicialPretende);
        }
    }, [visitasParceiro]);

    useEffect(() => {
        if (visitasParceiro?.length) {
            setVendedor({
                id: visitasParceiro[0].codigovendedor,
                label: visitasParceiro[0].nomevendedor
            });
        }
    }, [visitasParceiro]);

    const vendedoresOptions = visitasParceiro[0]?.vendedores.map(v => ({
        id: v.codvend,
        label: v.apelido
    }));

    const adicionarContato = () => {
        setContatos([
            ...contatos,
            {
                nome: '',
                email: '',
                whatsapp: '',
                nfe: false,
                entrega: false
            }
        ]);
    };

    const atualizarContato = (index, campo, valor) => {
        const novosContatos = [...contatos];
        novosContatos[index][campo] = valor;
        setContatos(novosContatos);
    };

    const removerContato = (index) => {
        const novosContatos = contatos.filter((_, i) => i !== index);
        setContatos(novosContatos);
    };

    const saveVisita = () => {
        let dados = {
            codparc: visitas[0].codigoparceiro,
            ad_codconsult: codigoConsultor,
            ad_dtultvisita: startDate != null ? moment(startDate).format("DD/MM/YYYY") : null,
            ad_treinamentos: chkTreinamentos
            , ad_fechou: chkFechou
            , ad_financeiro: chkFinanceiro
            , ad_financeiromsg: chkFinanceiroMSG
            , ad_whatsapp: whatsapp
            , dropRamo: dropRamo
            , dropTrabalha: dropTrabalha
            , dropPretende: dropPretende
            , dropVendedores: dropVendedores.toString()
            , latitude: coordsUsuario.latitude
            , longitude: coordsUsuario.longitude
            , distancia: Number(distancia)
        };
    }




    return (
        <Container>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={100} // ajuste se necessário
            >
                <ScrollView
                    contentContainerStyle={styles.container}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <ToastManager />
                    {visitasParceiro.length === 0 && <Card
                        borderColor="#1453F1"
                        backgroundColor="#1453F1"
                    >
                        <View style={styles.content}>

                            <View style={styles.iconContainer}>
                                <MaterialIcons name="search" size={22} color="#FFF" />
                            </View>

                            <View style={styles.textContainer}>
                                <Text style={styles.title}>
                                    Busque um parceiro
                                </Text>

                                <Text style={styles.description}>
                                    Digite abaixo o código do parceiro que está visitando.
                                </Text>

                                <Text style={styles.subDescription}>
                                    Após salvar, o parceiro será vinculado automaticamente à você.
                                </Text>
                            </View>

                        </View>

                    </Card>}


                    <View style={[styles.containerSearch, { marginTop: visitasParceiro.length > 0 ? -10 : 20, }]}>

                        {visitasParceiro.length === 0 && (
                            <Text style={styles.label}>
                                Código do Parceiro
                            </Text>
                        )}


                        <View style={styles.inputWrapper}>

                            <TextInput
                                placeholder="Digite o código do parceiro..."
                                placeholderTextColor="#8A94A6"
                                style={styles.input}
                                value={codparc}
                                keyboardType="numeric"
                                onChangeText={(text) => {
                                    const onlyNumbers = text.replace(/[^0-9]/g, '');
                                    setCodparc(onlyNumbers);
                                }}
                            />

                            <Pressable
                                onPress={handleSearchVisitar}
                                style={styles.searchButton}
                            >
                                {loadingSearch ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <MaterialIcons name="search" size={20} color="#fff" />
                                )}
                            </Pressable>

                        </View>
                    </View>
                    {/* <Progress currentStep={currentStep} /> */}
                    {visitasParceiro.length > 0 && !loadingSearch && (
                        <>
                            <Stepper
                                steps={steps}
                                currentStep={currentStep}
                                setCurrentStep={setCurrentStep}
                            />

                            {/* STEP 1 ---------------------------------------------------------------------------------------- */}
                            {currentStep === 1 && (
                                <>
                                    <Card
                                        borderColor={theme.colors.border}
                                        backgroundColor={theme.colors.background}
                                        style={{ marginTop: 20 }}
                                    >
                                        <View style={{ flexDirection: 'row' }}>
                                            <FontAwesome name="user-circle-o" size={16} color={theme.colors.text} style={{ marginRight: 8 }} />
                                            <View>
                                                <Text style={{ color: theme.colors.text, fontSize: 12, fontWeight: '600', letterSpacing: 1 }}>
                                                    Cliente
                                                </Text>
                                                <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: '600', marginTop: 4 }}>
                                                    {visitasParceiro[0].nomeparceiro}
                                                </Text>
                                            </View>
                                        </View>

                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                gap: 12,
                                                marginTop: 20,
                                            }}
                                        >
                                            <View
                                                style={{
                                                    flex: 1,
                                                    backgroundColor: themeMode === 'dark' ? theme.colors.backgroundInputOutline : '#F3F4F6',
                                                    padding: 12,
                                                    borderRadius: 12,
                                                }}
                                            >
                                                <View style={{ flexDirection: 'row' }}>
                                                    <View style={{ marginRight: 6, marginLeft: -6, width: 25, height: 25, borderRadius: 999, backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' }}><Feather name="user-check" size={16} color="black" /></View>
                                                    <View>
                                                        <Text style={{ color: '#6B7280', fontSize: 12 }}>
                                                            Consultor Externo
                                                        </Text>
                                                        <Text style={{ marginTop: 4, color: theme.colors.text }}>{visitasParceiro[0].codigoconsultor === 0 ? 'Sem consultor' : visitasParceiro[0].nomeconsultor}</Text>
                                                    </View>
                                                </View>
                                            </View>

                                            <View
                                                style={{
                                                    flex: 1,
                                                    backgroundColor: themeMode === 'dark' ? theme.colors.backgroundInputOutline : '#F3F4F6',
                                                    padding: 12,
                                                    borderRadius: 12,
                                                }}
                                            >
                                                <View style={{ flexDirection: 'row' }}>
                                                    <View style={{ marginRight: 6, marginLeft: -10, width: 25, height: 25, borderRadius: 999, backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' }}><Feather name="user-check" size={16} color="black" /></View>
                                                    <View>
                                                        <Text style={{ color: '#6B7280', fontSize: 12 }}>
                                                            Representante
                                                        </Text>
                                                        <Text style={{ marginTop: 4, color: theme.colors.text }}>{visitasParceiro[0].codigorepresentante === 0 ? 'S/Representante' : visitasParceiro[0].nomerepresentante}</Text>
                                                    </View>
                                                </View>
                                            </View>
                                        </View>

                                        <View
                                            style={{
                                                marginTop: 20,
                                                backgroundColor: '#E8EEF9',
                                                padding: 14,
                                                borderRadius: 14,
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                            }}
                                        >
                                            <View
                                                style={{
                                                    width: 36,
                                                    height: 36,
                                                    borderRadius: 10,
                                                    backgroundColor: '#2563EB',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                    marginRight: 12,
                                                }}
                                            >
                                                <Feather name="calendar" size={18} color="#FFF" />
                                            </View>

                                            <View style={{ flexDirection: 'row', flex: 1, justifyContent: 'space-between' }}>
                                                <View>
                                                    <TouchableOpacity onPress={() => setVisible(true)}>
                                                        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
                                                            Data da visita:
                                                        </Text>
                                                        <Text style={{ color: '#2563EB', fontWeight: '600', fontSize: 16, textAlign: 'center' }}>
                                                            {date.toLocaleDateString('pt-BR')}
                                                        </Text>
                                                    </TouchableOpacity>

                                                    <DateTimePickerModal
                                                        isVisible={visible}
                                                        mode="date"
                                                        themeVariant="light"
                                                        locale="pt-BR"
                                                        confirmTextIOS="Confirmar"
                                                        cancelTextIOS="Cancelar"
                                                        onConfirm={(selectedDate) => {
                                                            setDate(selectedDate);
                                                            setVisible(false);
                                                        }}
                                                        onCancel={() => setVisible(false)}
                                                    />
                                                </View>

                                                <View>
                                                    <Text style={{ color: '#6B7280', fontSize: 12 }}>
                                                        Última visita
                                                    </Text>
                                                    <Text style={{ color: '#2563EB', fontWeight: '600' }}>
                                                        {visitasParceiro[0].dataultimavisita ? new Date(visitasParceiro[0].dataultimavisita).toLocaleDateString('pt-BR') : 'Sem visitas'}
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>

                                        <View
                                            style={{
                                                marginTop: 20,
                                                backgroundColor: '#FEF3C7',
                                                borderRadius: 14,
                                                padding: 14,
                                                paddingRight: 35,
                                                borderWidth: 1,
                                                borderColor: '#FACC15',
                                            }}
                                        >
                                            <View style={{ flexDirection: 'row' }}>
                                                <Feather name="info" size={16} color="#B45309" style={{ marginRight: 5 }} />
                                                <View>
                                                    <Text style={{ fontWeight: '600', color: '#92400E' }}>
                                                        Campo sigiloso
                                                    </Text>
                                                    <TextInput placeholderTextColor='#B45309' multiline placeholder='Essa mensagem não estará disponível para o vendedor' />
                                                </View>
                                            </View>
                                        </View>
                                    </Card>

                                    <Card marginTop={20} backgroundColor='#FFF5F0' borderColor='#FFC9C9'>
                                        <View style={{ flexDirection: 'row' }}>
                                            <View>
                                                <Text style={{ fontWeight: 'bold', color: '#C10007', fontSize: 16 }}>{visitasParceiro[0].dias_sem_comprar} dias sem comprar!</Text>
                                                <Text style={{ fontWeight: 'bold', color: '#F54A55', fontSize: 14 }}>{visitasParceiro[0].dias_sem_cttprog} dias sem receber contato programado</Text>
                                            </View>
                                        </View>
                                        <View style={{ flexDirection: 'row', marginTop: 20, paddingRight: 20, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#FFC9C9' }}>
                                            <FontAwesome6 name="check-circle" size={24} color="#4E47E6" style={{ marginRight: 10 }} />
                                            <View>
                                                <Text style={{ fontWeight: 'bold', color: '#4E47E6', fontSize: 16 }}>Contato Programado!</Text>
                                                <Text style={{ fontWeight: 'bold', color: 'grey', fontSize: 14 }}>Sugestão: entrar em contato com o vendedor ou atribuir outro a este parceiro.</Text>
                                            </View>
                                        </View>
                                        <View style={{ marginTop: 10 }}>
                                            <Text style={{ fontWeight: 'bold', color: '#C10007', fontSize: 16 }}>Sem Whatsapp cadastrado!</Text>
                                            <Text style={{ color: '#4E47E6', fontSize: 14 }}>Você está a 404.11km deste cliente</Text>
                                        </View>
                                    </Card>
                                </>
                            )}

                            {/* STEP 2 ------------------------------------------------------------------------------------- */}

                            {currentStep === 2 && (
                                <>
                                    <Card header={<Text style={{ color: '#fff' }}>Informações de Contato</Text>} headerColor={'#152034'} borderColor={theme.colors.border} marginTop={20}>
                                        <Input marginVertical={10}
                                            label='E-mail'
                                            // disabled
                                            iconLabel={
                                                <View style={{ width: 30, height: 30, marginRight: 5, borderRadius: 60, backgroundColor: '#DBEAFE', alignItems: 'center', justifyContent: 'center' }}>
                                                    <MaterialCommunityIcons name="email-outline" size={18}
                                                        color="#2468FC" />
                                                </View>
                                            } placeholder='E-mail' value={visitasParceiro[0].email} />
                                        <Input marginVertical={10}
                                            label='Telefone Principal'
                                            disabled
                                            iconLabel={
                                                <View style={{ width: 30, height: 30, marginRight: 5, borderRadius: 60, backgroundColor: '#D0FAE5', alignItems: 'center', justifyContent: 'center' }}>
                                                    <Feather name="phone" size={18} color="#0E9F6F" />
                                                </View>
                                            } placeholder='Telefone Principal' value={visitasParceiro[0].telefoneprincipal} />
                                        <Input marginVertical={10}
                                            label='Telefone Secundario'
                                            disabled
                                            iconLabel={
                                                <View style={{ width: 30, height: 30, marginRight: 5, borderRadius: 60, backgroundColor: '#F3E8FF', alignItems: 'center', justifyContent: 'center' }}>
                                                    <Feather name="phone" size={18} color="#AA3BFB" />
                                                </View>
                                            } placeholder='Telefone Secundario' value={visitasParceiro[0].telefonesecundario ? visitasParceiro[0].telefonesecundario : '-'} />

                                        <Input ref={kmRef} marginVertical={10}
                                            error={errorKM && kmAtual.length === 0}
                                            label='KM atual do veículo'
                                            iconLabel={
                                                <View style={{ width: 30, height: 30, marginRight: 5, borderRadius: 60, backgroundColor: '#FFEDD4', alignItems: 'center', justifyContent: 'center' }}>
                                                    <FontAwesome5 name="car-side" size={16} color="#F77235" />
                                                </View>
                                            } placeholder='KM atual do veículo' value={kmAtual} onChangeText={value => setKmAtual(value)} />
                                        {errorKM && kmAtual.length === 0 && <Text style={{ color: 'red', marginTop: -5, marginLeft: 10 }}>{errorKM}</Text>}
                                    </Card>


                                    <Card
                                        header={
                                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                                <View style={{ flexDirection: 'row' }}>
                                                    <Ionicons name="chatbubble-outline" size={18} color="#fff" style={{ marginRight: 10 }} />
                                                    <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#fff' }}>
                                                        Contatos WhatsApp
                                                    </Text>
                                                </View>

                                                <Text style={{ fontSize: 12, color: '#fff', marginLeft: 10 }}>
                                                    {contatos.length} contatos
                                                </Text>
                                            </View>
                                        }
                                        headerColor={'#00845B'}
                                        borderColor={theme.colors.border}
                                        marginTop={20}
                                    >

                                        {contatos.length === 0 && (
                                            <Text style={{ color: 'red', marginTop: 10 }}>
                                                Nenhum contato cadastrado
                                            </Text>
                                        )}

                                        {contatos.map((contato, index) => (
                                            <View key={index}>

                                                <View
                                                    style={{
                                                        marginRight: 5,
                                                        alignItems: 'center',
                                                        flexDirection: 'row',
                                                        marginTop: 20,
                                                        justifyContent: 'space-between'
                                                    }}
                                                >

                                                    <View style={{
                                                        flexDirection: 'row', alignItems: 'center', borderRadius: 60,
                                                        backgroundColor: '#D0FAE5', padding: 5,
                                                        paddingHorizontal: 10,
                                                    }}>
                                                        <Feather name="user" size={18} color="black" style={{ marginRight: 10 }} />
                                                        <Text style={{ color: '#128561' }}>
                                                            Contato {index + 1}
                                                        </Text>
                                                    </View>

                                                    <TouchableOpacity onPress={() => removerContato(index)}>
                                                        <Feather name="trash-2" size={18} color="#C53030" />
                                                    </TouchableOpacity>

                                                </View>

                                                <View style={{
                                                    backgroundColor: themeMode === 'dark'
                                                        ? theme.colors.background
                                                        : '#F8FAFC',
                                                    marginHorizontal: -10,
                                                    paddingHorizontal: 20,
                                                    paddingBottom: 20,
                                                    marginTop: 20,
                                                    borderRadius: 8,
                                                    borderColor: '#EBEFF5'
                                                }}>

                                                    <Input
                                                        outline
                                                        label='Nome'
                                                        marginTop={10}
                                                        placeholder='Nome'
                                                        value={contato.nome}
                                                        onChangeText={(text) =>
                                                            atualizarContato(index, 'nome', text)
                                                        }
                                                    />

                                                    <Input
                                                        outline
                                                        style={{ flex: 1 }}
                                                        label='E-mail'
                                                        marginTop={10}
                                                        placeholder='E-mail'
                                                        value={contato.email}
                                                        onChangeText={(text) =>
                                                            atualizarContato(index, 'email', text)
                                                        }
                                                    />

                                                    <Input
                                                        outline
                                                        label='Whatsapp'
                                                        marginTop={10}
                                                        placeholder='99 99999 9999'
                                                        value={contato.whatsapp}
                                                        onChangeText={(text) =>
                                                            atualizarContato(index, 'whatsapp', text)
                                                        }
                                                    />

                                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>

                                                        <CustomCheckbox
                                                            label="NFE"
                                                            value={contato.nfe}
                                                            onChange={() =>
                                                                atualizarContato(index, 'nfe', !contato.nfe)
                                                            }
                                                        />

                                                        <CustomCheckbox
                                                            label="Entrega"
                                                            value={contato.entrega}
                                                            onChange={() =>
                                                                atualizarContato(index, 'entrega', !contato.entrega)
                                                            }
                                                        />

                                                    </View>

                                                </View>

                                            </View>
                                        ))}

                                        <Pressable
                                            onPress={adicionarContato}
                                            disabled={semWhatsapp}
                                            style={{
                                                backgroundColor: semWhatsapp ? '#ccc' : '#008058',
                                                marginTop: 16,
                                                padding: 18,
                                                borderRadius: 20,
                                                alignItems: 'center'
                                            }}
                                        >
                                            <Text style={{ color: '#fff' }}>
                                                + Adicionar Contato
                                            </Text>
                                        </Pressable>

                                        <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: '#FEE685', backgroundColor: '#FFFBEB', marginTop: 20, borderRadius: 15 }}>
                                            <TouchableOpacity
                                                style={styles.checkboxContainer}
                                                onPress={() => contatos.length > 0 ? Toast.show({
                                                    type: 'error',
                                                    text1: 'Não é possível marcar esta opção com contatos cadastrados',
                                                    //   text2: '',
                                                    position: 'top',
                                                    visibilityTime: 6000,
                                                    autoHide: true,
                                                    iconSize: 24,
                                                    // Custom close icon options
                                                    renderTrailingIcon: () => (
                                                        <Ionicons name="close" size={20} color="#000" />
                                                    ),
                                                }) : setSemWhatsapp(!semWhatsapp)}
                                            >
                                                <View
                                                    style={[
                                                        styles.checkbox,
                                                        semWhatsapp && styles.checked,
                                                    ]}
                                                />
                                                <Text style={styles.checkboxText}>
                                                    Parceiro sem Whatsapp
                                                </Text>
                                            </TouchableOpacity>
                                        </View>

                                    </Card>
                                </>
                            )}

                            {/* STEP 3 ------------------------------------------------------------------------------------- */}

                            {currentStep === 3 && (
                                <>
                                    <Card ref={ramoRef} marginTop={20} headerColor='#4933E7' header={
                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Feather name="briefcase" size={18} color="#fff" style={{ marginRight: 10 }} />
                                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#fff' }}>Ramo de Atividade</Text>
                                            </View>
                                            <View>
                                                <MaterialCommunityIcons name="compass-rose" size={18} color="#fff" />
                                            </View>
                                        </View>
                                    }>
                                        <MultiSelectChips
                                            options={visitasParceiro[0].ramoatividade
                                                .filter((item) => item.pai === 'Ramo de atividade')
                                                .map((item) => ({
                                                    id: item.codtipo,
                                                    label: item.tipoparceiro
                                                }))}

                                            value={ramoAtividade}

                                            backgroundColor={themeMode === 'dark' ? theme.colors.background : "#E8EDFF"}
                                            borderColor={errorRamo && ramoAtividade.length === 0 ? 'red' : '#4D37F0'}
                                            chipColor="#FFF"
                                            chipBorder="#C6D2FF"
                                            addButtonColor='#2F7CF6'
                                            addButton='+ Adicionar Ramo de Atividade'

                                            onChange={(values) => setRamoAtividade(values)}
                                        />
                                        {errorRamo && ramoAtividade.length === 0 && <Text style={{ color: 'red', marginTop: 5, marginLeft: 10 }}>{errorRamo}</Text>}
                                    </Card>


                                    <Card marginTop={20} headerColor='#7A1AF5' header={
                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Feather name="box" size={20} color="#fff" style={{ marginRight: 10 }} />
                                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#fff' }}>Produtos</Text>
                                            </View>
                                            <View>
                                                <Text style={{ fontSize: 12, color: '#fff', marginLeft: 10 }}>{visitasParceiro[0].whatsapp.length} Produtos</Text>
                                            </View>
                                        </View>
                                    }>
                                        <MultiSelectChips
                                            label={
                                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                    <View style={{ width: 30, height: 30, marginRight: 5, borderRadius: 60, backgroundColor: '#D0FAE5', alignItems: 'center', justifyContent: 'center' }}>
                                                        <Feather name="box" size={18} color="#0E9F6F" />
                                                    </View>
                                                    <View>
                                                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.colors.text }}>Produtos que trabalha</Text>
                                                    </View>
                                                </View>
                                            }
                                            options={visitasParceiro[0].ramoatividade
                                                .filter((item) => item.pai === 'Produtos que cliente trabalha')
                                                .map((item) => ({
                                                    id: item.codtipo,
                                                    label: item.tipoparceiro
                                                }))}

                                            value={produtosTrabalha}
                                            backgroundColor={themeMode === 'dark' ? theme.colors.background : "#ECFDF5"}
                                            borderColor="#A4F4CF"
                                            chipColor="#FFF"
                                            chipBorder="#A4F4CF"
                                            addButton='+ Adicionar Produtos'
                                            addButtonColor='#76BBA5'
                                            onChange={(values) => setProdutosTrabalha(values)}
                                        />

                                        <Separador texto='E' marginVertical={30} />

                                        <MultiSelectChips
                                            label={
                                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                    <View style={{ width: 30, height: 30, marginRight: 5, borderRadius: 60, backgroundColor: '#DBEAFE', alignItems: 'center', justifyContent: 'center' }}>
                                                        <Feather name="box" size={18} color="#3473FC" />
                                                    </View>
                                                    <View>
                                                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.colors.text }}>Produtos que pretende trabalhar</Text>
                                                    </View>
                                                </View>
                                            }
                                            options={visitasParceiro[0].ramoatividade
                                                .filter((item) => item.pai === 'Produtos que cliente pretende trabalhar')
                                                .map((item) => ({
                                                    id: item.codtipo,
                                                    label: item.tipoparceiro
                                                }))}

                                            value={produtosPretende}
                                            backgroundColor={themeMode === 'dark' ? theme.colors.background : '#DBEAFE'}
                                            borderColor="#2167E9"
                                            chipColor="#fff"
                                            chipBorder="#2167E9"
                                            addButton='+ Adicionar Produtos'
                                            addButtonColor='#2167E9'
                                            onChange={(values) => setProdutosPretende(values)}
                                        />
                                    </Card>
                                </>
                            )}

                            {/* STEP 4 ------------------------------------------------------------------------------------- */}

                            {currentStep === 4 && (
                                <>
                                    <Card marginTop={20} headerColor='#00877C' header={
                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Feather name="dollar-sign" size={18} color="#fff" style={{ marginRight: 10 }} />
                                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#fff' }}>Financeiro</Text>
                                            </View>
                                        </View>
                                    }>

                                        <CheckboxItem
                                            borderSelect='#00877C'
                                            isChecked={financeiroCredito}
                                            onPress={() => setIsFinanceiroCredito(prev => !prev)}
                                            label='Reavaliação de crédito' />
                                        <CheckboxItem
                                            borderSelect='#00877C'
                                            isChecked={financeiroDivida}
                                            onPress={() => setIsFinanceiroDivida(prev => !prev)}
                                            label='Pagar dívidas' />
                                        <CheckboxItem
                                            borderSelect='#00877C'
                                            isChecked={isAdSiteChecked}
                                            onPress={() => setIsAdSiteChecked(prev => !prev)}
                                            label='Adquirir ADSite?' />
                                        <CheckboxItem
                                            borderSelect='#00877C'
                                            isChecked={financeiroParceiroFechou}
                                            onPress={() => setIsFinanceiroParceiroFechou(prev => !prev)}
                                            label='Parceiro fechou ou não existe mais?' />

                                    </Card>

                                    <Card marginTop={20} headerColor='#152034' header={
                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <FontAwesome name="building-o" size={18} color="#fff" style={{ marginRight: 10 }} />
                                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#fff' }}>Comercial</Text>
                                            </View>
                                            <View>
                                                <MaterialIcons name="auto-graph" size={18} color="#fff" />
                                            </View>
                                        </View>
                                    }>

                                        <CheckboxItem
                                            borderSelect='#152034'
                                            isChecked={comercialFaltaContato}
                                            onPress={() => setComercialFaltaContato(prev => !prev)}
                                            label='Falta contato/retorno' />
                                        <CheckboxItem
                                            borderSelect='#152034'
                                            isChecked={comercialInteresseDisplay}
                                            onPress={() => setComercialInteresseDisplay(prev => !prev)}
                                            label='Interesse em Display' />
                                        <CheckboxItem
                                            borderSelect='#152034'
                                            isChecked={comercialInteresseTreinamento}
                                            onPress={() => setComercialInteresseTreinamento(prev => !prev)}
                                            label='Interesse em Treinamentos' />
                                        <CheckboxItem
                                            borderSelect='#152034'
                                            isChecked={comercialMostrouAmostras}
                                            onPress={() => setComercialMostrouAmostras(prev => !prev)}
                                            label='Mostrou mala de amostras?' />
                                        <CheckboxItem
                                            borderSelect='#152034'
                                            isChecked={comercialApresentouB2B}
                                            onPress={() => setComercialApresentouB2B(prev => !prev)}
                                            label='Apresentou o B2B?' />

                                        <View
                                            style={{
                                                marginTop: 20,
                                                backgroundColor: '#FFF8EC',
                                                borderRadius: 14,
                                                padding: 14,
                                                paddingRight: 35,
                                                borderWidth: 1,
                                                borderColor: '#FFD6A8',
                                            }}
                                        >
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{ fontWeight: '600', color: '#823652' }}>Classificação atual:</Text>
                                                <Text style={{ marginRight: 6, marginLeft: 6, fontWeight: 'bold', color: '#D9480F' }}>{visitasParceiro[0].classificacaofin}</Text>
                                                <Text style={{ fontWeight: '600', color: '#823652' }}>Tipo:</Text>
                                                <Text style={{ marginLeft: 6, fontWeight: 'bold', color: '#D9480F' }}>{visitasParceiro[0].tipoclassificacaofin}</Text>
                                            </View>

                                            <View style={{ borderWidth: 1, borderColor: '#FFD6A8', backgroundColor: '#FFFEFB', marginTop: 20, padding: 10, borderRadius: 8 }}>
                                                <Text style={{ fontWeight: '600', color: '#823652' }}>Data: 09/03/2026</Text>
                                                <Text style={{ fontWeight: '600', color: '#823652' }}>Upgrade por 3 meses? Em 12 meses para A: R$ 150.000,00 e para B: R$ 50.000,00, com compras em 3 meses diferentes.</Text>
                                            </View>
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
                                                addButton='Classificação'
                                                addButtonColor='#823652'
                                                marginTop={20}
                                                value={{ id: visitasParceiro[0].classificacaofin, label: visitasParceiro[0].classificacaofin }}
                                                onChange={(values) => setClassificacao(values)}
                                            />
                                        </View>

                                        <Input multiline placeholder='Informe concorrente, Produto, Preço' marginTop={20} label='Informações sobre concorrente' />

                                    </Card>

                                    <Card marginTop={20} headerColor='#0079C0' header={
                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Feather name="user" size={18} color="#fff" style={{ marginRight: 10 }} />
                                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#fff' }}>Vendedor</Text>
                                            </View>
                                            <View style={{ marginRight: 5, borderRadius: 60, backgroundColor: '#3387BA', padding: 5, alignItems: 'center', flexDirection: 'row' }}>
                                                <Text style={{ color: '#fff' }}>{visitasParceiro[0].nomevendedor}</Text>
                                            </View>
                                        </View>
                                    }>
                                        <MultiSelectChips
                                            single
                                            options={[
                                                { id: 1, label: "Sem vendedor" },
                                                ...vendedoresOptions
                                            ]}
                                            backgroundColor={themeMode === 'dark' ? theme.colors.background : '#FFFEFB'}
                                            borderColor="#0077BE"
                                            chipColor="#fff"
                                            chipBorder="#2167E9"
                                            addButton='Selecionar vendedor'
                                            addButtonColor='#0077BE'
                                            value={vendedor}
                                            onChange={(values) => setVendedor(values)}
                                        />
                                        <Input marginTop={20} multiline placeholder='Digite a mensagem para o vendedor' label='Mensagem para o vendedor' />

                                    </Card>

                                    <Card marginTop={20} headerColor='#DE003C' header={
                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <FontAwesome5 name="truck" size={18} color="#fff" style={{ marginRight: 10 }} />
                                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#fff' }}>Logistica</Text>
                                            </View>
                                            <View style={{ marginRight: 5, borderRadius: 60, backgroundColor: '#D3335E', padding: 5, alignItems: 'center', flexDirection: 'row' }}>
                                                <Text style={{ color: '#fff' }}>Entregas</Text>
                                            </View>
                                        </View>
                                    }>

                                        <CheckboxItem
                                            borderSelect='#D3335E'
                                            isChecked={logisticaMaterialDanificado}
                                            onPress={() => setLogisticaMaterialDanificado(prev => !prev)}
                                            label='Teve Material Danificado' />
                                        <CheckboxItem
                                            borderSelect='#D3335E'
                                            isChecked={logisticaNaoEntrega}
                                            onPress={() => setLogisticaNaoEntrega(prev => !prev)}
                                            label='Não entrega em Obras/Escadas' />

                                    </Card>
                                </>
                            )}

                            {/* STEP 5 ------------------------------------------------------------------------------------- */}
                            {currentStep === 5 && (
                                <>
                                    <Card ref={relatoRef} marginTop={20} headerColor='#4933E7' header={
                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Ionicons name="document-text-outline" size={18} color="#fff" style={{ marginRight: 10 }} />
                                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#fff' }}>Relato</Text>
                                            </View>
                                            <View style={{ marginRight: 5, borderRadius: 60, backgroundColor: '#6f60e5', padding: 5, alignItems: 'center', flexDirection: 'row' }}>
                                                <Text style={{ color: '#fff' }}>{relato.length}/500</Text>
                                            </View>
                                        </View>
                                    }>
                                        <Input error={errorRelato && relato.length === 0} onChangeText={setRelato} value={relato} multiline maxLength={500} placeholder='Digite a ação/conversa realizada com o cliente...' />
                                        {errorRelato && relato.length === 0 && <Text style={{ color: 'red', marginTop: 5, marginLeft: 10 }}>{errorRelato}</Text>}

                                        <ProgressBar campo={relato} max={500} color='#4933E7' />
                                    </Card>

                                    <Card ref={justificativaRef} marginTop={20} headerColor='#7A1AF5' header={
                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <MaterialIcons name="warning-amber" size={18} color="#fff" style={{ marginRight: 10 }} />
                                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#fff' }}>Justificativa</Text>
                                            </View>
                                            <View style={{ marginRight: 5, borderRadius: 60, backgroundColor: '#8e3ff4', padding: 5, alignItems: 'center', flexDirection: 'row' }}>
                                                <Text style={{ color: '#fff' }}>{justificativa.length}/500</Text>
                                            </View>
                                        </View>
                                    }>
                                        <Input error={errorJustificativa && justificativa.length === 0} onChangeText={setJustificativa} value={justificativa} multiline maxLength={500} placeholder='Digite a justificativa pela qual o cliente não e não tem Whatsapp cadastrado...' />
                                        {errorJustificativa && justificativa.length === 0 && <Text style={{ color: 'red', marginTop: 5, marginLeft: 10 }}>{errorJustificativa}</Text>}

                                        <ProgressBar campo={justificativa} max={500} color='#7A1AF5' />
                                    </Card>
                                </>

                            )}

                            <StepActions
                                currentStep={currentStep}
                                totalSteps={5}
                                onNext={() => setCurrentStep(prev => prev + 1)}
                                onPrev={() => setCurrentStep(prev => prev - 1)}
                                onSave={() => {

                                    const errors = validateFields()

                                    if (errors.length > 0) {

                                        setValidationErrors(errors)
                                        setModalVisible(true)

                                        return
                                    }

                                    setErrorKM(null)
                                    setErrorJustificativa(null)
                                    setErrorRamo(null)
                                    setErrorRelato(null)
                                    navigate('Confirmation')
                                }}
                            />

                            {/* {currentStep === 5 && (
                                <Pressable style={{ backgroundColor: '#008058', marginTop: 30, padding: 18, borderRadius: 20, alignItems: 'center' }}>
                                    <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>Salvar visita</Text>
                                </Pressable>
                            )} */}

                            <ValidationModal
                                visible={modalVisible}
                                errors={validationErrors}
                                onClose={() => setModalVisible(false)}
                                onNavigateToField={scrollToField}
                                theme={theme}
                            />

                        </>
                    )}

                    {loadingSearch && (
                        <VisitasSkeleton />
                    )}
                    {visitasParceiro.length === 0 && !loadingSearch && (
                        <View style={{ alignItems: 'center', marginTop: 20 }}>
                            <Text style={{ color: 'grey' }}>
                                Nenhuma visita encontrada.
                            </Text>
                        </View>
                    )}
                </ScrollView>
            </KeyboardAvoidingView>
        </Container>
    )
};

export default VisitasScreen;

const createStyles = (theme) =>
    StyleSheet.create({
        card: {
            borderRadius: 18,
            padding: 20,
        },
        content: {
            flexDirection: 'row',
            alignItems: 'flex-start',
        },
        iconContainer: {
            backgroundColor: 'rgba(255,255,255,0.15)',
            borderRadius: 14,
            padding: 12,
            marginRight: 15,
        },
        textContainer: {
            flex: 1,
        },
        title: {
            color: '#FFF',
            fontSize: 16,
            fontWeight: '700',
            marginBottom: 6,
        },
        description: {
            color: 'rgba(255,255,255,0.95)',
            fontSize: 13,
            marginBottom: 4,
        },
        subDescription: {
            color: 'rgba(255,255,255,0.75)',
            fontSize: 12,
        },
        container: {
            // padding: 20,
            // gap: 20,
            paddingBottom: 10,
            paddingTop: 20,
            backgroundColor: theme.colors.card,
        },

        header: { gap: 4 },
        welcome: { fontSize: 26, fontWeight: 'bold', color: theme.colors.text },
        subtitle: { fontSize: 14, opacity: 0.7, color: theme.colors.text },

        searchBox: {
            backgroundColor: theme.colors.card,
            borderRadius: 14,
            // paddingHorizontal: 16,
            borderWidth: 1,
            borderColor: theme.colors.border,
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100px',
        },
        searchInput: { width: 250, height: 48, color: theme.colors.text },

        cardsRow: { flexDirection: 'row', gap: 12 },

        viewSearch: {
            flexDirection: 'row',
            gap: 12,
            marginTop: 20
            // borderWidth: 1,
            // borderColor: '#000',
        },

        buttonSearch: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            justifyContent: 'center',
            backgroundColor: '#007bff',
            borderRadius: 8,
            padding: 10,
            width: 90
        },

        menuItem: {
            width: 90,
            height: 90,
            borderRadius: 16,
            backgroundColor: theme.colors.card,
            justifyContent: 'center',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: theme.colors.border,
        },
        menuIcon: { fontSize: 26 },
        menuText: { fontSize: 12, color: theme.colors.text },
        tag: { padding: 5, borderRadius: 8, backgroundColor: '#D4183D', width: 120 },

        containerSearch: {
            backgroundColor: '#F3F4F6',
            padding: 18,
            borderRadius: 16,
        },

        label: {
            fontSize: 13,
            fontWeight: '600',
            color: '#4B5563',
            marginBottom: 8,
        },

        inputWrapper: {
            backgroundColor: '#E5E7EB',
            borderRadius: 14,
            flexDirection: 'row',
            alignItems: 'center',
            paddingLeft: 14,
        },

        input: {
            flex: 1,
            height: 50,
            fontSize: 14,
            color: '#111827',
        },

        searchButton: {
            backgroundColor: '#2563EB',
            height: 42,
            width: 42,
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 6,
        },
        checkboxContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'flex-start',
            paddingVertical: 15,
            paddingHorizontal: 10
        },
        checkbox: {
            width: 20,
            height: 20,
            borderWidth: 2,
            borderColor: '#FEE685',
            marginRight: 10,
            borderRadius: 4,
        },
        checked: {
            backgroundColor: '#FEE685',
        },
        checkboxText: {
            fontSize: 14,
            color: '#b27305',
        },
        progressContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 8
        },

        progressBackground: {
            flex: 1,
            height: 6,
            backgroundColor: '#d9d9d9',
            borderRadius: 4,
            overflow: 'hidden',
            marginRight: 8
        },

        progressFill: {
            height: 6,
            backgroundColor: '#d35400'
        },

        counter: {
            fontSize: 12,
            color: '#2c3e50'
        }
    });