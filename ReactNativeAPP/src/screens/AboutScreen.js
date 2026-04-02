import React from "react";
import { ScrollView, Text, View, StyleSheet } from "react-native";
import { useTheme } from "../theme/ThemeContext";

const AboutScreen = () => {

    const { theme } = useTheme();

    return (
        <ScrollView
            style={{ backgroundColor: theme.colors.background }}
            contentContainerStyle={styles.container}
        >

            <Text style={[styles.title, { color: theme.colors.text }]}>
                O Novo Aplicativo do Consultor
            </Text>

            <Text style={[styles.paragraph, { color: theme.colors.text }]}>
                O Aplicativo do Consultor foi desenvolvido para apoiar e otimizar a rotina
                dos consultores externos durante as visitas aos parceiros (clientes),
                permitindo registrar de forma prática, rápida e organizada todas as
                informações coletadas em campo.
            </Text>

            <Text style={[styles.paragraph, { color: theme.colors.text }]}>
                A partir da identificação do parceiro pelo código, o consultor pode
                acessar o cadastro do cliente e registrar dados importantes da visita,
                como telefone, e-mail, endereço, ramo de atuação e informações sobre os
                produtos de interesse — seja para aquisição ou para comercialização.
            </Text>

            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                Registro completo das visitas
            </Text>

            <Text style={[styles.paragraph, { color: theme.colors.text }]}>
                Durante o atendimento, o aplicativo permite registrar as atividades
                realizadas na visita por meio de um campo de relato, além da justificativa
                do atendimento. Essas informações contribuem para manter um histórico
                organizado das interações com os parceiros e fortalecem o acompanhamento
                das ações realizadas em campo.
            </Text>

            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                Cadastro e atualização de informações
            </Text>

            <Text style={[styles.paragraph, { color: theme.colors.text }]}>
                O sistema também disponibiliza telas específicas para cadastro de novos
                clientes, atualização de dados existentes e registro dos contatos de
                WhatsApp dos parceiros, facilitando a comunicação e mantendo as
                informações sempre atualizadas.
            </Text>

            <Text style={[styles.paragraph, { color: theme.colors.text }]}>
                Além disso, é possível realizar consultas de clientes por cidade,
                permitindo que o consultor organize melhor suas visitas e identifique
                oportunidades de atendimento dentro de uma determinada região.
            </Text>

            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                Acompanhamento de desempenho do consultor
            </Text>

            <Text style={[styles.paragraph, { color: theme.colors.text }]}>
                O aplicativo conta ainda com uma área dedicada aos dados do consultor
                logado, onde são apresentados indicadores de desempenho (KPIs), como o
                total de visitas realizadas, metas mensais e outras informações
                relevantes para o acompanhamento das atividades e resultados.
            </Text>

            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                Nova experiência mobile
            </Text>

            <Text style={[styles.paragraph, { color: theme.colors.text }]}>
                Este aplicativo representa uma evolução da solução anteriormente
                utilizada em formato de página web. Com um novo layout e uma interface
                totalmente adaptada para dispositivos móveis, a plataforma foi
                redesenhada para proporcionar maior praticidade, mobilidade e eficiência
                durante o uso em campo.
            </Text>

            <Text style={[styles.paragraph, { color: theme.colors.text }]}>
                A proposta desta nova versão é substituir gradualmente a página web
                atualmente em produção, oferecendo uma experiência mais moderna,
                intuitiva e adequada às necessidades dos consultores externos.
            </Text>

        </ScrollView>
    );
};

export default AboutScreen;

const styles = StyleSheet.create({

    container: {
        padding: 24,
        paddingBottom: 40,
    },

    title: {
        fontSize: 22,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 24,
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: "600",
        marginTop: 18,
        marginBottom: 6,
    },

    paragraph: {
        fontSize: 14,
        lineHeight: 22,
    },

});