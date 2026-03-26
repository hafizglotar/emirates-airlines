$(document).ready(function(){
    // Inner Popup
    $(document).on('click', '.popNext', function(){
        $(this).next().fadeIn();
    });

    $(document).on('click', '.closePop, .barCPop', function(){
        $('.barCPop').hide();
    });

    // Outer Poup
    $(document).on('click', '.nextOuter', function(){
        $popStore = $(this).next().clone();
        $($popStore).appendTo('.popOuterInner');        
        $('.popOuter').fadeIn();
    });
    $(document).on('click', '.closeOuterPop, .popOuter', function(){
        $('.popOuterInner .barCPop').remove();
        $('.popOuter').hide();
    });
    // Help Click
    $(document).on('click', '.helpClick', function(){
        $('.helpPop').fadeIn();
    });
    $(document).on('click', '.closeHelp', function(){
        $('.helpPop').hide();
    });
    $(document).on('click', '.nextHelpBox', function(){
        $(this).next().fadeIn();
    });

    $(document).on('click', '.helpInnerPop .backWhiteButton', function(event){
        event.preventDefault();
        $(this).parent().hide();
    });
});
$(document).ready(function(){
    $(document).bind("contextmenu",function(e){
        return false;
    });
});