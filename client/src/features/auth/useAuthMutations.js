import { useMutation } from "@tanstack/react-query";
import { loginUser, registerUser } from "../../api/authApi";

export const useRegisterMutation = () => {
	return useMutation({
		mutationFn: registerUser,
	});
};

export const useLoginMutation = () => {
	return useMutation({
		mutationFn: loginUser,
	});
};
