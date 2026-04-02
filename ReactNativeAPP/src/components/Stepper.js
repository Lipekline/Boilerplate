import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

// import { Container } from './styles';

const DottedLine = ({ progress }) => {

    const totalDots = 4;
    const activeDots = Math.round(totalDots * progress);

    return (
        <View style={styles.dottedContainer}>
            {Array.from({ length: totalDots }).map((_, index) => (
                <View
                    key={index}
                    style={[
                        styles.dot,
                        index < activeDots && styles.dotActive
                    ]}
                />
            ))}
        </View>
    );
};

const Stepper = ({ currentStep, setCurrentStep }) => {

    const steps = [
        { id: 1, title: "Dados do Parceiro", subtitle: "Informações básicas" },
        { id: 2, title: "Contato", subtitle: "E-mail, telefone e WhatsApp" },
        { id: 3, title: "Produtos", subtitle: "Ramo e produtos" },
        { id: 4, title: "Setores", subtitle: "Financeiro, comercial e logística" },
        { id: 5, title: "Relatos", subtitle: "Relato e justificativa" },
    ];

    const progress = (currentStep - 1) / (steps.length - 1);


    const { theme, themeMode } = useTheme();

    return (
        <View style={{ marginTop: 20 }}>

            <View style={styles.stepRow}>

                {steps.map((step, index) => {

                    const active = step.id === currentStep;
                    const completed = step.id < currentStep;

                    const progress =
                        step.id < currentStep
                            ? 1
                            : step.id === currentStep
                                ? 0.5
                                : 0;

                    return (
                        <React.Fragment key={step.id}>

                            <TouchableOpacity
                                onPress={() => setCurrentStep(step.id)}
                                style={styles.stepItem}
                            >

                                <View
                                    style={[
                                        styles.circle,
                                        (active || completed) && styles.circleActive
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.circleText,
                                            (active || completed) && { color: "#FFF" }
                                        ]}
                                    >
                                        {step.id}
                                    </Text>
                                </View>

                                <Text style={[styles.stepTitle, { color: theme.colors.text }]}>{step.title}</Text>
                                <Text style={styles.stepSubtitle}>{step.subtitle}</Text>

                            </TouchableOpacity>

                            {/* Linha entre os steps */}
                            {index !== steps.length - 1 && (
                                <View style={styles.lineWrapper}>
                                    <DottedLine progress={progress} />
                                </View>
                            )}

                        </React.Fragment>
                    );
                })}

            </View>

        </View>
    );
};

export default Stepper;

const styles = StyleSheet.create({

    lineContainer: {
        position: "absolute",
        top: 18,
        left: 20,
        right: 20,
        height: 2
    },

    lineBackground: {
        position: "absolute",
        height: 2,
        width: "100%",
        backgroundColor: "#E5E7EB"
    },

    lineProgress: {
        position: "absolute",
        height: 2,
        backgroundColor: "#334155"
    },

    stepRow: {
        flexDirection: "row",
        justifyContent: "space-between"
    },

    stepItem: {
        alignItems: "center",
        width: 60,
        // marginLeft: 
    },

    circle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "#E5E7EB",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2
    },

    circleActive: {
        backgroundColor: "#334155"
    },

    circleText: {
        fontWeight: "600",
        color: "#64748B"
    },

    stepTitle: {
        fontSize: 11,
        fontWeight: "600",
        marginTop: 6,
        textAlign: "center"
    },

    stepSubtitle: {
        fontSize: 9,
        color: "#64748B",
        textAlign: "center"
    },
    lineContainer: {
        position: "absolute",
        top: 18,
        left: 35,
        right: 35,
    },

    dottedContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },

    dot: {
        width: 5,
        height: 5,
        borderRadius: 3,
        backgroundColor: "#CBD5F5",
        marginRight: 2
    },

    dotActive: {
        backgroundColor: "#334155"
    },
    lineWrapper: {
        width: 6,
        // justifyContent: "center",
        marginTop: 16,
        alignItems: "center"
    }


});